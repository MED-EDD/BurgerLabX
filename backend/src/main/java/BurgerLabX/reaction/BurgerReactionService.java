package BurgerLabX.reaction;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import BurgerLabX.customburger.CustomBurger;
import BurgerLabX.customburger.CustomBurgerService;
import BurgerLabX.customburger.PublishedBurger;
import BurgerLabX.user.User;
import BurgerLabX.user.UserRepository;

@Service
@Transactional(readOnly = true)
public class BurgerReactionService {

	private final BurgerReactionRepository reactionRepository;
	private final UserRepository userRepository;
	private final CustomBurgerService customBurgerService;

	public BurgerReactionService(
			BurgerReactionRepository reactionRepository,
			UserRepository userRepository,
			CustomBurgerService customBurgerService) {
		this.reactionRepository = reactionRepository;
		this.userRepository = userRepository;
		this.customBurgerService = customBurgerService;
	}

	@Transactional
	public PublishedBurger setReaction(String burgerId, String userId, ReactionType type) {
		validateUserId(userId);
		if (type == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Reaction type must be LIKE or DISLIKE.");
		}
		CustomBurger burger = customBurgerService.getPublishedBurger(burgerId);
		User user = userRepository.findById(userId)
				.orElseGet(() -> userRepository.save(new User(userId)));
		BurgerReaction reaction = reactionRepository.findByUser_IdAndBurger_Id(userId, burgerId)
				.orElseGet(() -> new BurgerReaction(user, burger, type));
		reaction.setType(type);
		reactionRepository.save(reaction);
		return customBurgerService.getPublishedSummary(burgerId, userId);
	}

	@Transactional
	public PublishedBurger removeReaction(String burgerId, String userId) {
		validateUserId(userId);
		customBurgerService.getPublishedBurger(burgerId);
		reactionRepository.findByUser_IdAndBurger_Id(userId, burgerId)
				.ifPresent(reactionRepository::delete);
		return customBurgerService.getPublishedSummary(burgerId, userId);
	}

	private void validateUserId(String userId) {
		if (userId == null || userId.isBlank()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A development user ID is required.");
		}
	}
}
