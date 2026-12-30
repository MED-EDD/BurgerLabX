package BurgerLabX.user;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "app_users")
public class User {

	@Id
	@Column(nullable = false, updatable = false, length = 100)
	private String id;

	protected User() {
	}

	public User(String id) {
		this.id = id;
	}

	public String getId() {
		return id;
	}
}
