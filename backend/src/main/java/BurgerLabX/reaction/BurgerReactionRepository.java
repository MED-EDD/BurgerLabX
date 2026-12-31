package BurgerLabX.reaction;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface BurgerReactionRepository extends JpaRepository<BurgerReaction, Long> {

	Optional<BurgerReaction> findByUser_IdAndBurger_Id(String userId, String burgerId);

	long countByBurger_IdAndType(String burgerId, ReactionType type);

	void deleteByBurger_Id(String burgerId);
}
