
import { useState } from 'react';
import SchedulePeriod from '../schedule/SchedulePeriod';
import './Schedule.css';
import initialAppointments from '../../data/appointments'; // Importamos os dados aqui!

// Declara a função do componente 'Schedule'.
function Schedule() {

  // Cria um estado para armazenar os agendamentos, inicializando com os dados de 'initialAppointments'.
  const [appointments, setAppointments] = useState(initialAppointments);

  // Função para remover um agendamento com base na hora.
  const removeAppointment = (timeToRemove) => {
    // Filtra a lista, mantendo apenas os agendamentos que têm a hora diferente da que queremos remover
    const updatedList = appointments.filter((app) => app.time !== timeToRemove);
    setAppointments(updatedList); // Atualiza a tela!
  };

  return (
    // Cria uma div para agrupar os três períodos.
    <div className="scheduleContainer">
        {/* Chama o componente SchedulePeriod. Ele passa a string "Manhã" para a prop 'period' e "08:00 - 12:00" para a prop 'hours'. */}
      <SchedulePeriod period="Manhã" hours="09h-12h" appointments={appointments} removeAppointment={removeAppointment}/>
       {/* Chama o mesmo componente novamente, reaproveitando a estrutura dele, mas agora enviando os dados da tarde. */}
      <SchedulePeriod period="Tarde" hours="13h-18h" appointments={appointments} removeAppointment={removeAppointment}/>
       {/* Chama o componente uma terceira vez, passando os dados da noite. */}
      <SchedulePeriod period="Noite" hours="19h-21h" appointments={appointments} removeAppointment={removeAppointment}/>
    </div>
  );
}

export default Schedule;