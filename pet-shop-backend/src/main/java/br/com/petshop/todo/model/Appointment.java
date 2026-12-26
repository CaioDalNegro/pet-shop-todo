package br.com.petshop.todo.model;

import java.time.LocalDate;
import java.time.LocalTime;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@NoArgsConstructor // Gera um construtor sem argumentos
@AllArgsConstructor  // Gera um construtor com todos os argumentos
@Data  // Gera getters, setters e outros métodos úteis automaticamente
public class Appointment {

    // Atributos da classe--------------------->
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "Identificador do agendamento", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    private Long id; // Identificador único do agendamento

    @NotBlank // Valida que o campo 'tutor' não pode estar em branco
    @Schema(description = "Nome do tutor do pet", example = "Helena Souza")
    private String tutor; // Nome do tutor do pet

    @NotBlank // Valida que o campo 'pet' não pode estar em branco
    @Schema(description = "Nome do pet", example = "Cheddar")
    private String pet; // Nome do pet

    @Schema(description = "Telefone do tutor", example = "(11) 9 0000-0000")
    private String telephone; // Número de telefone do tutor

    @NotBlank // Valida que o campo 'service' não pode estar em branco
    @Schema(description = "Serviço solicitado", example = "Banho e tosa")
    private String service; // Tipo de serviço solicitado

    @NotNull // Valida que o campo 'date' foi informado
    @Column(nullable = false)  // Define que a coluna 'date' não pode ser nula
    @Schema(description = "Data do agendamento", example = "2026-12-28", requiredMode = Schema.RequiredMode.REQUIRED)
    private LocalDate date; // Data do agendamento

    @NotNull // Valida que o campo 'time' foi informado
    @Column(nullable = false)  // Define que a coluna 'time' não pode ser nula
    @Schema(description = "Horário do agendamento", type = "string", example = "14:00", requiredMode = Schema.RequiredMode.REQUIRED)
    private LocalTime time; // Horário do agendamento
}
