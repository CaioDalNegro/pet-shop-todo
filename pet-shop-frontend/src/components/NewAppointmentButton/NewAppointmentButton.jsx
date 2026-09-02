import "./NewAppointmentButton.css";

export function NewAppointmentButton({ onClick }) {
  return (
    <button className="btn-novo-agendamento" onClick={onClick}>
      NOVO AGENDAMENTO
    </button>
  );
}