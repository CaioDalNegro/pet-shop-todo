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

@CrossOrigin(origins = "http://localhost:5173")// Permite que o frontend (em http://localhost:5173) acesse os endpoints deste controlador
@RestController
public class AppointmentController {

    AppointmentRepository appointmentRepository;

    // Construtor para injetar o repositório de agendamentos
    public AppointmentController(AppointmentRepository appointmentRepository) {
        this.appointmentRepository = appointmentRepository;
    }

    // Endpoint para listar todos os agendamentos
    @GetMapping("/appointments")
    public List<Appointment> getAppointments() {
        return appointmentRepository.findAll();
    }

    // Endpoint para criar um novo agendamento
    @PostMapping("/appointments")
    public Appointment createAppointment(@RequestBody Appointment appointment) {
        return appointmentRepository.save(appointment);
    }

    // Endpoint para deletar um agendamento pelo ID
    @DeleteMapping("/appointments/{id}")
    public void deleteAppointment(@PathVariable Long id) {
        appointmentRepository.deleteById(id);
    }
}
