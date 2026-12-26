import './AppointmentCard.css';

function AppointmentCard({appointment, removeAppointment}) {
    // Retorno do que será renderizado na tela.
    return (
    // DIV para agrupar os elementos de texto.
    <div className="appointmentRow">
      <span className="time">{appointment.time.slice(0, 5)}</span> {/* Mostra só HH:mm */}
      <span className="names"><strong>{appointment.pet}</strong> / {appointment.tutor}</span>
      <span className="service">{appointment.service}</span>
      <button className="removeBtn" onClick={() => removeAppointment(appointment.id)}>Remover agendamento</button>
    </div>
  );
}

export default AppointmentCard;