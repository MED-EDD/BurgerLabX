package BurgerLabX.config;

import java.io.IOException;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.web.csrf.HttpSessionCsrfTokenRepository;

import BurgerLabX.user.AuthService;

@Configuration
public class SecurityConfig {

	@Bean
	PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder();
	}

	@Bean
	AuthenticationManager authenticationManager(AuthService authService, PasswordEncoder passwordEncoder) {
		DaoAuthenticationProvider provider = new DaoAuthenticationProvider(authService);
		provider.setPasswordEncoder(passwordEncoder);
		return new ProviderManager(provider);
	}

	@Bean
	SecurityContextRepository securityContextRepository() {
		return new HttpSessionSecurityContextRepository();
	}

	@Bean
	SecurityFilterChain securityFilterChain(
			HttpSecurity http,
			SecurityContextRepository securityContextRepository) throws Exception {
		HttpSessionCsrfTokenRepository csrfTokenRepository = new HttpSessionCsrfTokenRepository();
		csrfTokenRepository.setHeaderName("X-CSRF-TOKEN");

		http
				.cors(cors -> {
				})
				.csrf(csrf -> csrf.csrfTokenRepository(csrfTokenRepository))
				.securityContext(context -> context.securityContextRepository(securityContextRepository))
				.sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED))
				.formLogin(form -> form.disable())
				.httpBasic(basic -> basic.disable())
				.logout(logout -> logout.disable())
				.exceptionHandling(exceptions -> exceptions
						.authenticationEntryPoint((request, response, exception) ->
								writeError(response, 401, "Authentication required"))
						.accessDeniedHandler((request, response, exception) ->
								writeError(response, 403, "Access denied")))
				.authorizeHttpRequests(authorize -> authorize
						.requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
						.requestMatchers(HttpMethod.GET, "/api/session/csrf").permitAll()
						.requestMatchers(HttpMethod.POST, "/api/session/login").permitAll()
						.requestMatchers(HttpMethod.GET, "/api/session/login").authenticated()
						.requestMatchers(HttpMethod.POST, "/api/session/logout").authenticated()
						.requestMatchers(HttpMethod.GET, "/api/products/**").permitAll()
						.requestMatchers(HttpMethod.GET, "/api/ingredients/**").permitAll()
						.requestMatchers(HttpMethod.GET, "/api/custom-burgers/published").permitAll()
						.requestMatchers(HttpMethod.GET, "/api/custom-burgers/mine").hasRole("CUSTOMER")
						.requestMatchers(HttpMethod.POST, "/api/custom-burgers").hasRole("CUSTOMER")
						.requestMatchers(HttpMethod.GET, "/api/custom-burgers").hasRole("ADMIN")
						.requestMatchers("/api/custom-burgers/*/reaction").hasRole("CUSTOMER")
						.requestMatchers("/api/custom-burgers/**").hasRole("ADMIN")
						.requestMatchers(HttpMethod.POST, "/api/orders").hasRole("CUSTOMER")
						.requestMatchers(HttpMethod.GET, "/api/orders/**").hasAnyRole("CUSTOMER", "ADMIN")
						.requestMatchers(HttpMethod.PUT, "/api/orders/*/status").hasRole("ADMIN")
						.requestMatchers(HttpMethod.POST, "/api/products/**").hasRole("ADMIN")
						.requestMatchers(HttpMethod.PUT, "/api/products/**").hasRole("ADMIN")
						.requestMatchers(HttpMethod.DELETE, "/api/products/**").hasRole("ADMIN")
						.requestMatchers(HttpMethod.POST, "/api/ingredients/**").hasRole("ADMIN")
						.requestMatchers(HttpMethod.PUT, "/api/ingredients/**").hasRole("ADMIN")
						.requestMatchers(HttpMethod.DELETE, "/api/ingredients/**").hasRole("ADMIN")
						.anyRequest().authenticated());

		return http.build();
	}

	private static void writeError(
			jakarta.servlet.http.HttpServletResponse response,
			int status,
			String message) throws IOException {
		response.setStatus(status);
		response.setContentType(MediaType.APPLICATION_JSON_VALUE);
		response.getWriter().write("{\"message\":\"" + message + "\"}");
	}
}
