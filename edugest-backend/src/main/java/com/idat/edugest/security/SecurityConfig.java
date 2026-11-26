package com.idat.edugest.security;

import java.nio.charset.StandardCharsets;
import javax.crypto.spec.SecretKeySpec;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.server.resource.authentication.*;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfigurationSource;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Value("${app.jwt.secret}")
    private String secret;

    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    JwtEncoder encoder() {
        return new NimbusJwtEncoder(
                new ImmutableSecret<>(
                        secret.getBytes(StandardCharsets.UTF_8)
                )
        );
    }

    @Bean
    JwtDecoder decoder() {
        return NimbusJwtDecoder
                .withSecretKey(
                        new SecretKeySpec(
                                secret.getBytes(StandardCharsets.UTF_8),
                                "HmacSHA256"
                        )
                )
                .macAlgorithm(MacAlgorithm.HS256)
                .build();
    }

    @Bean
    SecurityFilterChain filter(
            HttpSecurity http,
            CorsConfigurationSource corsConfigurationSource, com.idat.edugest.repository.UsuarioRepository usuarios
    ) throws Exception {

        var authoritiesConverter =
                new JwtGrantedAuthoritiesConverter();

        authoritiesConverter.setAuthoritiesClaimName("rol");
        authoritiesConverter.setAuthorityPrefix("ROLE_");

        var authenticationConverter =
                new JwtAuthenticationConverter();

        authenticationConverter.setJwtGrantedAuthoritiesConverter(
                authoritiesConverter
        );

        return http

                .csrf(csrf -> csrf.disable())

                .cors(cors -> cors.configurationSource(
                        corsConfigurationSource
                ))

                .sessionManagement(session ->
                        session.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )
                )

                .authorizeHttpRequests(auth -> auth

                        .requestMatchers(
                                "/api/auth/login",
                                "/swagger-ui/**",
                                "/swagger-ui.html",
                                "/v3/api-docs/**"
                        ).permitAll()

                        .requestMatchers("/api/usuarios/**")
                        .hasRole("ADMIN")

                        .requestMatchers("/api/secciones/**")
                        .hasRole("ADMIN")

                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/cursos/**"
                        ).hasRole("ADMIN")

                        .requestMatchers("/api/cursos/**")
                        .hasRole("ADMIN")

                        .requestMatchers("/api/asignaciones/**")
                        .hasRole("ADMIN")

                        .requestMatchers("/api/matriculas/**").hasRole("ADMIN")
                        .requestMatchers("/api/academico/profesor/**").hasRole("PROFESOR")
                        .requestMatchers("/api/academico/estudiante/**").hasRole("ESTUDIANTE")
                        .anyRequest().denyAll()
                )

                .oauth2ResourceServer(oauth ->
                        oauth.jwt(jwt ->
                                jwt.jwtAuthenticationConverter(token -> {
                                    var u=usuarios.findById(((Number)token.getClaims().get("uid")).longValue()).orElse(null);
                                    if(u==null || !u.activo || !u.rol.name().equals(token.getClaimAsString("rol"))) throw new org.springframework.security.oauth2.server.resource.InvalidBearerTokenException("Usuario no disponible");
                                    return authenticationConverter.convert(token);
                                })
                        )
                )

                .build();
    }
}