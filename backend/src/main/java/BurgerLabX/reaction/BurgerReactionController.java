package BurgerLabX.reaction;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.Authentication;

import BurgerLabX.customburger.PublishedBurger;

@RestController
@RequestMapping("/api/custom-burgers/{burgerId}/reaction")
public class BurgerReactionController {

	private final BurgerReactionService reactionService;

	public BurgerReactionController(BurgerReactionService reactionService) {
		this.reactionService = reactionService;
	}

	@PutMapping
	public PublishedBurger setReaction(
			@PathVariable String burgerId,
			@Valid @RequestBody SetReactionRequest request,
			Authentication authentication) {
		return reactionService.setReaction(burgerId, authentication.getName(), request.type());
	}

	@DeleteMapping
	public PublishedBurger removeReaction(@PathVariable String burgerId, Authentication authentication) {
		return reactionService.removeReaction(burgerId, authentication.getName());
	}

	public record SetReactionRequest(@NotNull ReactionType type) {
	}
}
