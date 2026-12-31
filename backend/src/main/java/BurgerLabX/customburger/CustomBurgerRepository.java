package BurgerLabX.customburger;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomBurgerRepository extends JpaRepository<CustomBurger, String> {

	List<CustomBurger> findByStatusIgnoreCase(String status);

	List<CustomBurger> findByCreator_EmailIgnoreCase(String email);
}
