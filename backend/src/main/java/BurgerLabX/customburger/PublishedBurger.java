package BurgerLabX.customburger;

import java.util.List;

import BurgerLabX.reaction.ReactionType;

public record PublishedBurger(
		String id,
		String name,
		List<String> ingredients,
		String creator,
		long likes,
		long dislikes,
		ReactionType currentUserReaction) {
}
