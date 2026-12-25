package BurgerLabX.ingredient;

import java.net.URI;
import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@RestController
@RequestMapping("/api/ingredients")
public class IngredientController {

	private final IngredientService ingredientService;

	public IngredientController(IngredientService ingredientService) {
		this.ingredientService = ingredientService;
	}

	@GetMapping
	public List<Ingredient> getIngredients(@RequestParam(required = false) String type) {
		return ingredientService.getIngredients(type);
	}

	@GetMapping("/{id}")
	public ResponseEntity<Ingredient> getIngredient(@PathVariable String id) {
		return ResponseEntity.ok(ingredientService.getIngredient(id));
	}

	@PostMapping
	public ResponseEntity<Ingredient> createIngredient(@Valid @RequestBody Ingredient ingredient) {
		Ingredient createdIngredient = ingredientService.createIngredient(ingredient);
		URI location = ServletUriComponentsBuilder.fromCurrentRequest()
				.path("/{id}")
				.buildAndExpand(createdIngredient.getId())
				.toUri();
		return ResponseEntity.created(location).body(createdIngredient);
	}

	@PutMapping("/{id}")
	public ResponseEntity<Ingredient> updateIngredient(
			@PathVariable String id,
			@Valid @RequestBody Ingredient ingredient) {
		return ResponseEntity.ok(ingredientService.updateIngredient(id, ingredient));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteIngredient(@PathVariable String id) {
		ingredientService.deleteIngredient(id);
		return ResponseEntity.noContent().build();
	}
}
