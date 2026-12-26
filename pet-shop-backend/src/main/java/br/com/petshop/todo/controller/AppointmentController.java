package br.com.petshop.todo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import br.com.petshop.todo.model.Appointment;
import br.com.petshop.todo.repository.AppointmentRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@CrossOrigin(origins = "http://localhost:5173")// Permite que o frontend (em http://localhost:5173) acesse os endpoints deste controlador
@Tag(name = "Agendamentos", description = "Operações de agendamento do pet shop")
@RestController
public class AppointmentController {

    AppointmentRepository appointmentRepository;

    // Construtor para injetar o repositório de agendamentos
    public AppointmentController(AppointmentRepository appointmentRepository) {
        this.appointmentRepository = appointmentRepository;
    }

    // Endpoint para listar todos os agendamentos
    @Operation(summary = "Lista todos os agendamentos")
    @GetMapping("/appointments")
    public List<Appointment> getAppointments() {
        return appointmentRepository.findAll();
    }

    // Endpoint para criar um novo agendamento
    @Operation(summary = "Cria um novo agendamento", description = "O ID é gerado automaticamente pelo banco de dados.")
    @PostMapping("/appointments")
    public Appointment createAppointment(@Valid @RequestBody Appointment appointment) {
        return appointmentRepository.save(appointment);
    }

    // Endpoint para deletar um agendamento pelo ID
    @Operation(summary = "Remove um agendamento pelo ID")
    @DeleteMapping("/appointments/{id}")
    public void deleteAppointment(@Parameter(description = "ID do agendamento", example = "1") @PathVariable Long id) {
        appointmentRepository.deleteById(id);
    }
}
