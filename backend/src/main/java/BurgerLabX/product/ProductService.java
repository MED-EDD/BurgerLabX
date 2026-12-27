package BurgerLabX.product;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@Transactional(readOnly = true)
public class ProductService {

	private final ProductRepository productRepository;

	public ProductService(ProductRepository productRepository) {
		this.productRepository = productRepository;
	}

	public List<Product> getProducts(String category) {
		if (category == null || category.isBlank()) {
			return productRepository.findAll();
		}
		return productRepository.findByCategoryIgnoreCase(category.trim());
	}

	public Product getProduct(String id) {
		return productRepository.findById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
						"Product not found: " + id));
	}

	@Transactional
	public Product createProduct(Product product) {
		if (productRepository.existsById(product.getId())) {
			throw new ResponseStatusException(HttpStatus.CONFLICT,
					"Product already exists: " + product.getId());
		}
		return productRepository.save(product);
	}

	@Transactional
	public Product updateProduct(String id, Product updatedProduct) {
		Product existingProduct = getProduct(id);
		existingProduct.setName(updatedProduct.getName());
		existingProduct.setDescription(updatedProduct.getDescription());
		existingProduct.setIngredients(updatedProduct.getIngredients());
		existingProduct.setPrice(updatedProduct.getPrice());
		existingProduct.setImage(updatedProduct.getImage());
		existingProduct.setCategory(updatedProduct.getCategory());
		return productRepository.save(existingProduct);
	}

	@Transactional
	public void deleteProduct(String id) {
		Product product = getProduct(id);
		productRepository.delete(product);
	}
}
