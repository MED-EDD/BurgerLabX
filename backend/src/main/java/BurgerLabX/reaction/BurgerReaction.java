package BurgerLabX.reaction;

import BurgerLabX.customburger.CustomBurger;
import BurgerLabX.user.User;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;

@Entity
@Table(
		name = "burger_reactions",
		uniqueConstraints = @UniqueConstraint(
				name = "uk_burger_reaction_user_burger",
				columnNames = { "user_id", "burger_id" }))
public class BurgerReaction {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "user_id", nullable = false)
	private User user;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "burger_id", nullable = false)
	private CustomBurger burger;

	@Enumerated(EnumType.STRING)
	@Column(nullable = false, length = 10)
	private ReactionType type;

	protected BurgerReaction() {
	}

	public BurgerReaction(User user, CustomBurger burger, ReactionType type) {
		this.user = user;
		this.burger = burger;
		this.type = type;
	}

	public ReactionType getType() {
		return type;
	}

	public void setType(ReactionType type) {
		this.type = type;
	}
}
