package br.com.petshop.todo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.petshop.todo.model.Appointment;

// Responsavel por fazer a comunicação com o banco de dados, utilizando o JPA para realizar operações CRUD na entidade Appointment.
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    
}