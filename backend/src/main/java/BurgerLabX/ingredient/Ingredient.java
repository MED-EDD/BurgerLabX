package BurgerLabX.ingredient;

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
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "ingredients")
public class Ingredient {

	@Id
	@NotBlank
	@Column(nullable = false, updatable = false, length = 100)
	private String id;

	@NotBlank
	@Column(nullable = false, length = 120)
	private String name;

	@NotBlank
	@Column(nullable = false, length = 50)
	private String type;

	@NotNull
	@DecimalMin("0.0")
	@Digits(integer = 8, fraction = 2)
	@Column(nullable = false, precision = 10, scale = 2)
	private BigDecimal price;

	@NotNull
	@Column(nullable = false, length = 2048)
	private String image;

	@Size(max = 20)
	@ElementCollection(fetch = FetchType.EAGER)
	@CollectionTable(name = "ingredient_tags", joinColumns = @JoinColumn(name = "ingredient_id"))
	@Column(name = "tag", nullable = false, length = 50)
	@OrderColumn(name = "tag_order")
	private List<@NotBlank @Size(max = 50) String> tags = new ArrayList<>();

	public Ingredient() {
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

	public String getType() {
		return type;
	}

	public void setType(String type) {
		this.type = type;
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

	public List<String> getTags() {
		return tags;
	}

	public void setTags(List<String> tags) {
		this.tags = tags == null ? new ArrayList<>() : new ArrayList<>(tags);
	}
}
