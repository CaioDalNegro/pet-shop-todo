package br.com.petshop.todo.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;

// Configura as informações gerais exibidas na página do Swagger
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI petShopOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Pet Shop API")
                        .description("API REST para gerenciamento de agendamentos de um pet shop.")
                        .version("v1"));
    }
}
