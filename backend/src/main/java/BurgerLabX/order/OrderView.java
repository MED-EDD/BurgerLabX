package BurgerLabX.order;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record OrderView(
		Long id,
		String customerEmail,
		BigDecimal total,
		String status,
		LocalDateTime createdAt,
		String itemsSummary,
		List<ItemView> items) {

	public record ItemView(
			String productId,
			String productName,
			int quantity,
			BigDecimal unitPrice,
			String ingredientsSummary) {
	}
}
