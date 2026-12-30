package BurgerLabX.customburger;

import java.util.ArrayList;
import java.util.List;

import BurgerLabX.user.User;
import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OrderColumn;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "custom_burgers")
public class CustomBurger {

	@Id
	@NotBlank
	@Column(nullable = false, updatable = false, length = 36)
	private String id;

	@NotBlank
	@Size(max = 120)
	@Column(nullable = false, length = 120)
	private String name;

	@ManyToOne(optional = false)
	@JoinColumn(name = "user_id", nullable = false)
	private User creator;

	@ElementCollection(fetch = FetchType.EAGER)
	@CollectionTable(name = "custom_burger_ingredients", joinColumns = @JoinColumn(name = "burger_id"))
	@Column(name = "ingredient_id", nullable = false, length = 100)
	@OrderColumn(name = "ingredient_order")
	private List<String> ingredientIds = new ArrayList<>();

	@NotBlank
	@Column(nullable = false, length = 20)
	private String status = "PENDING";

	protected CustomBurger() {
	}

	public CustomBurger(String id, String name, User creator, List<String> ingredientIds) {
		this.id = id;
		this.name = name;
		this.creator = creator;
		setIngredientIds(ingredientIds);
	}

	public String getId() {
		return id;
	}

	public String getName() {
		return name;
	}

	public User getCreator() {
		return creator;
	}

	public List<String> getIngredientIds() {
		return ingredientIds;
	}

	public void setIngredientIds(List<String> ingredientIds) {
		this.ingredientIds = ingredientIds == null ? new ArrayList<>() : new ArrayList<>(ingredientIds);
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}
}
