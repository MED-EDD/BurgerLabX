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
	public CustomBurger create(String name, List<String> ingredientIds, String userEmail) {
		if (ingredientIds == null || ingredientIds.isEmpty()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Select at least one ingredient.");
		}
		if (ingredientIds.stream().distinct().count() != ingredientIds.size()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "An ingredient can only be selected once.");
		}

		List<Ingredient> ingredients = ingredientRepository.findAllById(ingredientIds);
		if (ingredients.size() != ingredientIds.size()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "One or more ingredients were not found.");
		}

		User creator = userRepository.findByEmailIgnoreCase(userEmail)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Customer account not found."));
		return customBurgerRepository.save(
				new CustomBurger(UUID.randomUUID().toString(), name, creator, ingredientIds));
	}

	public List<CustomBurger> getAll() {
		return customBurgerRepository.findAll();
	}

	public List<CustomBurger> getMine(String email) {
		return customBurgerRepository.findByCreator_EmailIgnoreCase(email);
	}

	@Transactional
	public CustomBurger approve(String id) {
		CustomBurger burger = getBurger(id);
		requirePending(burger);
		burger.setStatus("PUBLISHED");
		return customBurgerRepository.save(burger);
	}

	@Transactional
	public CustomBurger reject(String id) {
		CustomBurger burger = getBurger(id);
		requirePending(burger);
		burger.setStatus("REJECTED");
		return customBurgerRepository.save(burger);
	}

	@Transactional
	public void delete(String id) {
		CustomBurger burger = getBurger(id);
		reactionRepository.deleteByBurger_Id(burger.getId());
		customBurgerRepository.delete(burger);
	}

	public List<PublishedBurger> getPublished(String userEmail) {
		String userId = userEmail == null || userEmail.isBlank()
				? null
				: userRepository.findByEmailIgnoreCase(userEmail).map(User::getId).orElse(null);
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

	private void requirePending(CustomBurger burger) {
		if (!"PENDING".equalsIgnoreCase(burger.getStatus())) {
			throw new ResponseStatusException(
					HttpStatus.CONFLICT, "Only pending custom burgers can be reviewed.");
		}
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
				burger.getCreator().getEmail(),
				reactionRepository.countByBurger_IdAndType(burger.getId(), ReactionType.LIKE),
				reactionRepository.countByBurger_IdAndType(burger.getId(), ReactionType.DISLIKE),
				currentReaction);
	}
}
