package BurgerLabX.order;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

	private final OrderService orderService;

	public OrderController(OrderService orderService) {
		this.orderService = orderService;
	}

	@PostMapping
	public ResponseEntity<CreateOrderResponse> create(
			@Valid @RequestBody CreateOrderRequest request,
			Authentication authentication) {
		Order order = orderService.create(authentication.getName(), request);
		return ResponseEntity.status(HttpStatus.CREATED)
				.body(new CreateOrderResponse(String.valueOf(order.getId())));
	}

	@GetMapping
	public List<OrderView> getOrders(Authentication authentication) {
		boolean administrator = isAdministrator(authentication);
		return orderService.getOrders(authentication.getName(), administrator).stream()
				.map(OrderController::toView)
				.toList();
	}

	@GetMapping("/{id}")
	public OrderView getOrder(@PathVariable long id, Authentication authentication) {
		return toView(orderService.getOrder(id, authentication.getName(), isAdministrator(authentication)));
	}

	@PutMapping("/{id}/status")
	public OrderView updateStatus(
			@PathVariable long id,
			@Valid @RequestBody UpdateOrderStatusRequest request) {
		return toView(orderService.updateStatus(id, request.status()));
	}

	private static boolean isAdministrator(Authentication authentication) {
		return authentication.getAuthorities().stream()
				.anyMatch(authority -> authority.getAuthority().equals("ROLE_ADMIN"));
	}

	private static OrderView toView(Order order) {
		List<OrderView.ItemView> items = order.getItems().stream()
				.map(item -> new OrderView.ItemView(
						item.getProductId(),
						item.getProductName(),
						item.getQuantity(),
						item.getUnitPrice(),
						item.getIngredientsSummary()))
				.toList();
		String summary = items.stream()
				.map(item -> item.productName() + " × " + item.quantity())
				.collect(java.util.stream.Collectors.joining(", "));
		return new OrderView(
				order.getId(),
				order.getCustomer().getEmail(),
				order.getTotal(),
				order.getStatus().name(),
				order.getCreatedAt(),
				summary,
				items);
	}

	public record CreateOrderResponse(String orderId) {
	}

	public record UpdateOrderStatusRequest(@NotBlank String status) {
	}
}
