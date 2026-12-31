package BurgerLabX.order;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CreateOrderRequest(@NotEmpty @Size(max = 50) List<@NotNull @Valid Item> items) {

	public record Item(
			@Size(max = 100) String productId,
			@Size(max = 120) String customBurgerName,
			@Size(max = 20) List<@NotBlank @Size(max = 100) String> customIngredientIds,
			@NotNull @Min(1) @Max(99) Integer quantity) {
	}
}
