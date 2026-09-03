package br.com.petshop.todo.model;

import java.time.LocalDate;
import java.time.LocalTime;

import jakarta.persistence.Id;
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

    private String tutor; // Nome do tutor do pet
    private String pet; // Nome do pet
    private String telephone; // Número de telefone do tutor
    private String service; // Tipo de serviço solicitado
    private LocalDate date; // Data do agendamento
    private LocalTime time; // Horário do agendamento
}
