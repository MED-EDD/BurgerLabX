package BurgerLabX.ingredient;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface IngredientRepository extends JpaRepository<Ingredient, String> {

	List<Ingredient> findByTypeIgnoreCase(String type);
}
