import './SchedulePeriod.css';
import appointments from "../../data/appointments";
import AppointmentCard from "../appointment/AppointmentCard";

// Função React chamada 'SchedulePeriod------------------------------------------------------------------->
function SchedulePeriod({ period, hours, appointments, removeAppointment }) {

    // Filtra os agendamentos com base no período selecionado
    const filteredAppointments = appointments.filter((appointment) => {
      const hour = parseInt(appointment.time.split(':')[0], 10); // Converte a hora para número inteiro

      // Condições baseadas na prop "period"
      if (period === "Manhã") {
        return hour < 12;
      }
      
      if (period === "Tarde") {
        return hour >= 12 && hour < 18;
      }
      
      if (period === "Noite") {
        return hour >= 18;
      }

      return false;
    });

    // Retorno do que será renderizado na tela.
    return (
    // DIV para agrupar os elementos de texto.
    <div className="periodCard">
      <div className="periodHeader">

        <div className="periodTitle">
          <h3>{period}</h3> {/* Cria um cabeçalho (h3) e injeta o valor da variável 'period'. */}
        </div>

        <span className="periodHours">{hours}</span>
      </div>

      {/* <AppointmentCard appointment={appointments[0]} /> */}

      {/* Renderiza os agendamentos */}
      {/* {appointments.map((appointment) => (
        <AppointmentCard 
          key={appointment.time} 
          appointment={appointment} 
        />))} */}
        
      {/* Renderiza os agendamentos filtrados com base no período selecionado */}
      {filteredAppointments.map((appointment) => (
        <AppointmentCard 
          key={appointment.time} 
          appointment={appointment} 
          removeAppointment={removeAppointment} // Passa a função removeAppointment como prop para o componente AppointmentCard
        />
      ))}

    </div>
  );
}

export default SchedulePeriod;