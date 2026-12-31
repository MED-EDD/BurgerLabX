package BurgerLabX.order;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, Long> {

	@EntityGraph(attributePaths = { "customer", "items" })
	List<Order> findByCustomer_IdOrderByCreatedAtDesc(String customerId);

	@EntityGraph(attributePaths = { "customer", "items" })
	List<Order> findAllByOrderByCreatedAtDesc();

	@EntityGraph(attributePaths = { "customer", "items" })
	Optional<Order> findWithCustomerAndItemsById(Long id);
}
