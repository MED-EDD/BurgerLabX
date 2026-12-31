package BurgerLabX.order;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "order_items")
public class OrderItem {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "order_id", nullable = false)
	private Order order;

	@Column(name = "product_id", length = 100)
	private String productId;

	@Column(name = "product_name", nullable = false, length = 120)
	private String productName;

	@Column(nullable = false)
	private int quantity;

	@Column(name = "purchase_unit_price", nullable = false, precision = 10, scale = 2)
	private BigDecimal unitPrice;

	@Column(name = "ingredients_summary", length = 2048)
	private String ingredientsSummary;

	protected OrderItem() {
	}

	public OrderItem(
			Order order,
			String productId,
			String productName,
			int quantity,
			BigDecimal unitPrice,
			String ingredientsSummary) {
		this.order = order;
		this.productId = productId;
		this.productName = productName;
		this.quantity = quantity;
		this.unitPrice = unitPrice;
		this.ingredientsSummary = ingredientsSummary;
	}

	public String getProductId() {
		return productId;
	}

	public String getProductName() {
		return productName;
	}

	public int getQuantity() {
		return quantity;
	}

	public BigDecimal getUnitPrice() {
		return unitPrice;
	}

	public String getIngredientsSummary() {
		return ingredientsSummary;
	}
}
