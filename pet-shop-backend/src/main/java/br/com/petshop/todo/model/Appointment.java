package br.com.petshop.todo.model;

import java.time.LocalDate;
import java.time.LocalTime;

import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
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
    private Long id; // Identificador único do agendamento

    @NotBlank // Valida que o campo 'tutor' não pode estar em branco
    private String tutor; // Nome do tutor do pet

    @NotBlank // Valida que o campo 'pet' não pode estar em branco
    private String pet; // Nome do pet

    private String telephone; // Número de telefone do tutor

    @NotBlank // Valida que o campo 'service' não pode estar em branco
    private String service; // Tipo de serviço solicitado

    @Column(nullable = false)  // Define que a coluna 'date' não pode ser nula
    private LocalDate date; // Data do agendamento

    @Column(nullable = false)  // Define que a coluna 'time' não pode ser nula
    private LocalTime time; // Horário do agendamento
}
