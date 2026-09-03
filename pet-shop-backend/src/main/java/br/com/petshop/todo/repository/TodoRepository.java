package br.com.petshop.todo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.petshop.todo.model.Appointment;

public interface TodoRepository extends JpaRepository<Appointment, Long> {
    
}