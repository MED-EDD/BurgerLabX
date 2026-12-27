package BurgerLabX.product;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OrderColumn;
import jakarta.persistence.Table;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "products")
public class Product {

	@Id
	@NotBlank
	@Column(nullable = false, updatable = false, length = 100)
	private String id;

	@NotBlank
	@Column(nullable = false, length = 120)
	private String name;

	@NotNull
	@Size(max = 2048)
	@Column(nullable = false, length = 2048)
	private String description;

	@NotNull
	@DecimalMin("0.0")
	@Digits(integer = 8, fraction = 2)
	@Column(nullable = false, precision = 10, scale = 2)
	private BigDecimal price;

	@NotNull
	@Column(nullable = false, length = 2048)
	private String image;

	@NotBlank
	@Pattern(regexp = "burger|side|drink|dessert")
	@Column(nullable = false, length = 20)
	private String category;

	@Size(max = 100)
	@ElementCollection(fetch = FetchType.EAGER)
	@CollectionTable(name = "product_ingredients", joinColumns = @JoinColumn(name = "product_id"))
	@Column(name = "ingredient", nullable = false, length = 100)
	@OrderColumn(name = "ingredient_order")
	private List<@NotBlank @Size(max = 100) String> ingredients = new ArrayList<>();

	public Product() {
	}

	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public BigDecimal getPrice() {
		return price;
	}

	public void setPrice(BigDecimal price) {
		this.price = price;
	}

	public String getImage() {
		return image;
	}

	public void setImage(String image) {
		this.image = image;
	}

	public String getCategory() {
		return category;
	}

	public void setCategory(String category) {
		this.category = category;
	}

	public List<String> getIngredients() {
		return ingredients;
	}

	public void setIngredients(List<String> ingredients) {
		this.ingredients = ingredients == null ? new ArrayList<>() : new ArrayList<>(ingredients);
	}
}
