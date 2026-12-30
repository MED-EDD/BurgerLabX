package BurgerLabX.customburger;

import java.math.BigDecimal;
import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/custom-burgers")
public class CustomBurgerController {

	private final CustomBurgerService customBurgerService;

	public CustomBurgerController(CustomBurgerService customBurgerService) {
		this.customBurgerService = customBurgerService;
	}

	@GetMapping("/published")
	public List<PublishedBurger> getPublished(@RequestParam(required = false) String userId) {
		return customBurgerService.getPublished(userId);
	}

	@PostMapping
	public ResponseEntity<CustomBurgerView> create(@Valid @RequestBody CreateCustomBurgerRequest request) {
		CustomBurger created = customBurgerService.create(
				request.name(), request.ingredientIds(), request.userId());
		return ResponseEntity.status(HttpStatus.CREATED).body(toView(created));
	}

	@GetMapping
	public List<CustomBurgerView> getAll() {
		return customBurgerService.getAll().stream().map(this::toView).toList();
	}

	@PutMapping("/{id}/approve")
	public CustomBurgerView approve(@PathVariable String id) {
		return toView(customBurgerService.approve(id));
	}

	private CustomBurgerView toView(CustomBurger burger) {
		List<String> ingredientNames = customBurgerService.ingredientNames(burger.getIngredientIds());
		return new CustomBurgerView(
				burger.getId(),
				burger.getName(),
				burger.getCreator().getId(),
				String.join(", ", ingredientNames),
				customBurgerService.price(burger.getIngredientIds()),
				burger.getStatus());
	}

	public record CreateCustomBurgerRequest(
			@NotBlank @Size(max = 120) String name,
			@NotNull List<@NotBlank String> ingredientIds,
			@NotBlank String userId) {
	}

	public record CustomBurgerView(
			String id,
			String name,
			String userEmail,
			String ingredients,
			BigDecimal price,
			String status) {
	}
}
