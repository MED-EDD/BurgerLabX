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
	public PublishedBurger setReaction(String burgerId, String userEmail, ReactionType type) {
		if (type == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Reaction type must be LIKE or DISLIKE.");
		}
		CustomBurger burger = customBurgerService.getPublishedBurger(burgerId);
		User user = userRepository.findByEmailIgnoreCase(userEmail)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Customer account not found."));
		BurgerReaction reaction = reactionRepository.findByUser_IdAndBurger_Id(user.getId(), burgerId)
				.orElseGet(() -> new BurgerReaction(user, burger, type));
		reaction.setType(type);
		reactionRepository.save(reaction);
		return customBurgerService.getPublishedSummary(burgerId, user.getId());
	}

	@Transactional
	public PublishedBurger removeReaction(String burgerId, String userEmail) {
		customBurgerService.getPublishedBurger(burgerId);
		User user = userRepository.findByEmailIgnoreCase(userEmail)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Customer account not found."));
		reactionRepository.findByUser_IdAndBurger_Id(user.getId(), burgerId)
				.ifPresent(reactionRepository::delete);
		return customBurgerService.getPublishedSummary(burgerId, user.getId());
	}
}
