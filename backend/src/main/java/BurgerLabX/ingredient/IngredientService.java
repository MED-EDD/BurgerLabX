package BurgerLabX.ingredient;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@Transactional(readOnly = true)
public class IngredientService {

	private final IngredientRepository ingredientRepository;

	public IngredientService(IngredientRepository ingredientRepository) {
		this.ingredientRepository = ingredientRepository;
	}

	public List<Ingredient> getIngredients(String type) {
		if (type == null || type.isBlank()) {
			return ingredientRepository.findAll();
		}
		return ingredientRepository.findByTypeIgnoreCase(type.trim());
	}

	public Ingredient getIngredient(String id) {
		return ingredientRepository.findById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
						"Ingredient not found: " + id));
	}

	@Transactional
	public Ingredient createIngredient(Ingredient ingredient) {
		if (ingredientRepository.existsById(ingredient.getId())) {
			throw new ResponseStatusException(HttpStatus.CONFLICT,
					"Ingredient already exists: " + ingredient.getId());
		}
		return ingredientRepository.save(ingredient);
	}

	@Transactional
	public Ingredient updateIngredient(String id, Ingredient updatedIngredient) {
		Ingredient existingIngredient = getIngredient(id);
		existingIngredient.setName(updatedIngredient.getName());
		existingIngredient.setType(updatedIngredient.getType());
		existingIngredient.setPrice(updatedIngredient.getPrice());
		existingIngredient.setImage(updatedIngredient.getImage());
		existingIngredient.setTags(updatedIngredient.getTags());
		return ingredientRepository.save(existingIngredient);
	}

	@Transactional
	public void deleteIngredient(String id) {
		Ingredient ingredient = getIngredient(id);
		ingredientRepository.delete(ingredient);
	}
}
