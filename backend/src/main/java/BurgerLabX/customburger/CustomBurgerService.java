package BurgerLabX.customburger;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import BurgerLabX.ingredient.Ingredient;
import BurgerLabX.ingredient.IngredientRepository;
import BurgerLabX.reaction.BurgerReactionRepository;
import BurgerLabX.reaction.ReactionType;
import BurgerLabX.user.User;
import BurgerLabX.user.UserRepository;

@Service
@Transactional(readOnly = true)
public class CustomBurgerService {

	private final CustomBurgerRepository customBurgerRepository;
	private final UserRepository userRepository;
	private final IngredientRepository ingredientRepository;
	private final BurgerReactionRepository reactionRepository;

	public CustomBurgerService(
			CustomBurgerRepository customBurgerRepository,
			UserRepository userRepository,
			IngredientRepository ingredientRepository,
			BurgerReactionRepository reactionRepository) {
		this.customBurgerRepository = customBurgerRepository;
		this.userRepository = userRepository;
		this.ingredientRepository = ingredientRepository;
		this.reactionRepository = reactionRepository;
	}

	@Transactional
	public CustomBurger create(String name, List<String> ingredientIds, String userId) {
		if (userId == null || userId.isBlank()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A development user ID is required.");
		}

		List<String> safeIngredientIds = ingredientIds == null ? List.of() : ingredientIds;
		List<Ingredient> ingredients = ingredientRepository.findAllById(safeIngredientIds);
		if (ingredients.size() != safeIngredientIds.size()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "One or more ingredients were not found.");
		}

		User creator = userRepository.findById(userId)
				.orElseGet(() -> userRepository.save(new User(userId)));
		return customBurgerRepository.save(
				new CustomBurger(UUID.randomUUID().toString(), name, creator, safeIngredientIds));
	}

	public List<CustomBurger> getAll() {
		return customBurgerRepository.findAll();
	}

	@Transactional
	public CustomBurger approve(String id) {
		CustomBurger burger = getBurger(id);
		burger.setStatus("PUBLISHED");
		return customBurgerRepository.save(burger);
	}

	public List<PublishedBurger> getPublished(String userId) {
		List<PublishedBurger> published = new ArrayList<>();
		for (CustomBurger burger : customBurgerRepository.findByStatusIgnoreCase("PUBLISHED")) {
			published.add(toPublishedBurger(burger, userId));
		}
		return published;
	}

	public PublishedBurger getPublishedSummary(String id, String userId) {
		return toPublishedBurger(getPublishedBurger(id), userId);
	}

	public CustomBurger getBurger(String id) {
		return customBurgerRepository.findById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Custom burger not found: " + id));
	}

	public CustomBurger getPublishedBurger(String id) {
		CustomBurger burger = getBurger(id);
		if (!"PUBLISHED".equalsIgnoreCase(burger.getStatus())) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Custom burger not found: " + id);
		}
		return burger;
	}

	public List<String> ingredientNames(List<String> ingredientIds) {
		List<String> names = new ArrayList<>();
		for (String ingredientId : ingredientIds) {
			ingredientRepository.findById(ingredientId).ifPresent(ingredient -> names.add(ingredient.getName()));
		}
		return names;
	}

	public BigDecimal price(List<String> ingredientIds) {
		BigDecimal total = new BigDecimal("2.50");
		for (Ingredient ingredient : ingredientRepository.findAllById(ingredientIds)) {
			total = total.add(ingredient.getPrice());
		}
		return total;
	}

	private PublishedBurger toPublishedBurger(CustomBurger burger, String userId) {
		ReactionType currentReaction = userId == null || userId.isBlank()
				? null
				: reactionRepository.findByUser_IdAndBurger_Id(userId, burger.getId())
						.map(reaction -> reaction.getType())
						.orElse(null);

		return new PublishedBurger(
				burger.getId(),
				burger.getName(),
				ingredientNames(burger.getIngredientIds()),
				burger.getCreator().getId(),
				reactionRepository.countByBurger_IdAndType(burger.getId(), ReactionType.LIKE),
				reactionRepository.countByBurger_IdAndType(burger.getId(), ReactionType.DISLIKE),
				currentReaction);
	}
}
