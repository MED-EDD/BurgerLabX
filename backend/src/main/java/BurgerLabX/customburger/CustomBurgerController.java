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
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/api/custom-burgers")
public class CustomBurgerController {

	private final CustomBurgerService customBurgerService;

	public CustomBurgerController(CustomBurgerService customBurgerService) {
		this.customBurgerService = customBurgerService;
	}

	@GetMapping("/published")
	public List<PublishedBurger> getPublished(Authentication authentication) {
		return customBurgerService.getPublished(currentEmail(authentication));
	}

	@PostMapping
	public ResponseEntity<CustomBurgerView> create(
			@Valid @RequestBody CreateCustomBurgerRequest request,
			Authentication authentication) {
		CustomBurger created = customBurgerService.create(
				request.name(), request.ingredientIds(), authentication.getName());
		return ResponseEntity.status(HttpStatus.CREATED).body(toView(created));
	}

	@GetMapping("/mine")
	public List<CustomBurgerView> getMine(Authentication authentication) {
		return customBurgerService.getMine(authentication.getName()).stream().map(this::toView).toList();
	}

	@GetMapping
	public List<CustomBurgerView> getAll() {
		return customBurgerService.getAll().stream().map(this::toView).toList();
	}

	@PutMapping("/{id}/approve")
	public CustomBurgerView approve(@PathVariable String id) {
		return toView(customBurgerService.approve(id));
	}

	@PutMapping("/{id}/reject")
	public CustomBurgerView reject(@PathVariable String id) {
		return toView(customBurgerService.reject(id));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> delete(@PathVariable String id) {
		customBurgerService.delete(id);
		return ResponseEntity.noContent().build();
	}

	private CustomBurgerView toView(CustomBurger burger) {
		List<String> ingredientNames = customBurgerService.ingredientNames(burger.getIngredientIds());
		return new CustomBurgerView(
				burger.getId(),
				burger.getName(),
				burger.getCreator().getEmail(),
				String.join(", ", ingredientNames),
				customBurgerService.price(burger.getIngredientIds()),
				burger.getStatus());
	}

	private String currentEmail(Authentication authentication) {
		return authentication == null || !authentication.isAuthenticated()
				|| "anonymousUser".equals(authentication.getName())
						? null
						: authentication.getName();
	}

	public record CreateCustomBurgerRequest(
			@NotBlank @Size(max = 120) String name,
			@NotNull List<@NotBlank String> ingredientIds) {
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
