package BurgerLabX.order;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import BurgerLabX.ingredient.Ingredient;
import BurgerLabX.ingredient.IngredientRepository;
import BurgerLabX.product.Product;
import BurgerLabX.product.ProductRepository;
import BurgerLabX.user.User;
import BurgerLabX.user.UserRepository;
import BurgerLabX.user.UserRole;

@Service
@Transactional(readOnly = true)
public class OrderService {

	private static final BigDecimal CUSTOM_BURGER_BASE_PRICE = new BigDecimal("2.50");

	private final OrderRepository orderRepository;
	private final ProductRepository productRepository;
	private final IngredientRepository ingredientRepository;
	private final UserRepository userRepository;

	public OrderService(
			OrderRepository orderRepository,
			ProductRepository productRepository,
			IngredientRepository ingredientRepository,
			UserRepository userRepository) {
		this.orderRepository = orderRepository;
		this.productRepository = productRepository;
		this.ingredientRepository = ingredientRepository;
		this.userRepository = userRepository;
	}

	@Transactional
	public Order create(String customerEmail, CreateOrderRequest request) {
		User customer = getCustomer(customerEmail);
		Order order = new Order(customer);
		BigDecimal total = BigDecimal.ZERO;

		for (CreateOrderRequest.Item requestedItem : request.items()) {
			OrderItem item = createItem(order, requestedItem);
			order.addItem(item);
			total = total.add(item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity())));
		}

		order.setTotal(total);
		return orderRepository.save(order);
	}

	public List<Order> getOrders(String userEmail, boolean administrator) {
		if (administrator) {
			return orderRepository.findAllByOrderByCreatedAtDesc();
		}
		User customer = getCustomer(userEmail);
		return orderRepository.findByCustomer_IdOrderByCreatedAtDesc(customer.getId());
	}

	public Order getOrder(long id, String userEmail, boolean administrator) {
		Order order = orderRepository.findWithCustomerAndItemsById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Order not found."));
		if (!administrator && !order.getCustomer().getEmail().equalsIgnoreCase(userEmail)) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Order not found.");
		}
		return order;
	}

	@Transactional
	public Order updateStatus(long id, String status) {
		Order order = orderRepository.findWithCustomerAndItemsById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Order not found."));
		try {
			order.setStatus(OrderStatus.valueOf(status.trim().toUpperCase(Locale.ROOT)));
		} catch (IllegalArgumentException exception) {
			throw new ResponseStatusException(
					HttpStatus.BAD_REQUEST, "Status must be PENDING, PREPARING, DELIVERED, or CANCELLED.");
		}
		return orderRepository.save(order);
	}

	private OrderItem createItem(Order order, CreateOrderRequest.Item request) {
		boolean hasProductId = request.productId() != null && !request.productId().isBlank();
		boolean hasCustomName = request.customBurgerName() != null && !request.customBurgerName().isBlank();
		boolean hasCustomIngredients = request.customIngredientIds() != null
				&& !request.customIngredientIds().isEmpty();

		if (hasProductId == (hasCustomName || hasCustomIngredients)) {
			throw new ResponseStatusException(
					HttpStatus.BAD_REQUEST, "Each order item must be either a product or a custom burger.");
		}

		if (hasProductId) {
			Product product = productRepository.findById(request.productId())
					.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found."));
			return new OrderItem(
					order,
					product.getId(),
					product.getName(),
					request.quantity(),
					product.getPrice(),
					String.join(", ", product.getIngredients()));
		}

		List<String> ingredientIds = request.customIngredientIds();
		if (!hasCustomName || !hasCustomIngredients
				|| ingredientIds.stream().distinct().count() != ingredientIds.size()) {
			throw new ResponseStatusException(
					HttpStatus.BAD_REQUEST, "Custom burgers need a name and a non-duplicated ingredient list.");
		}
		List<Ingredient> ingredients = ingredientRepository.findAllById(ingredientIds);
		if (ingredients.size() != ingredientIds.size()) {
			throw new ResponseStatusException(
					HttpStatus.BAD_REQUEST, "One or more custom burger ingredients were not found.");
		}

		BigDecimal price = CUSTOM_BURGER_BASE_PRICE;
		List<String> ingredientNames = new ArrayList<>();
		for (Ingredient ingredient : ingredients) {
			price = price.add(ingredient.getPrice());
			ingredientNames.add(ingredient.getName());
		}
		return new OrderItem(
				order,
				null,
				request.customBurgerName().trim(),
				request.quantity(),
				price,
				String.join(", ", ingredientNames));
	}

	private User getCustomer(String email) {
		User customer = userRepository.findByEmailIgnoreCase(email)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Customer account not found."));
		if (customer.getRole() != UserRole.CUSTOMER) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only customers can place or view customer orders.");
		}
		return customer;
	}
}
