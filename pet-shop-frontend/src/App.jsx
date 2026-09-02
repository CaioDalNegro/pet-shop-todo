import { useState } from 'react';

import "./App.css";
import Header from "./components/header/Header.jsx";
import Schedule from "./components/schedule/Schedule.jsx";
import NewAppointment from "./components/NewAppointment/NewAppointment.jsx";
import { NewAppointmentButton } from './components/NewAppointmentButton/NewAppointmentButton.jsx';
import initialAppointments from './data/appointments.js';

function App() {

  const [appointments, setAppointments] = useState(initialAppointments); // Estado de appointments
  const [isFormOpen, setIsFormOpen] = useState(false); // Estado para controlar a exibição do formulário de novo agendamento

  const today = new Date().toISOString().split("T")[0]; // Obtém a data de hoje no formato YYYY-MM-DD
  const [selectedDate, setSelectedDate] = useState(today); // Estado para controlar a data selecionada
  const filteredAppointments = appointments.filter((app) => app.date === selectedDate); // Filtra os agendamentos com base na data selecionada

  // Função para adicionar novo agendamento -------------------------->
  function addAppointment(newAppointment) {
    setAppointments([...appointments, newAppointment]); // Atualiza a lista de agendamentos com o novo agendamento
    setIsFormOpen(false); // Fecha o modal após adicionar o agendamento
  }

  // Função para remover um agendamento com base na hora ------------->
  const removeAppointment = (timeToRemove) => {
    const updatedList = appointments.filter((app) => app.time !== timeToRemove); // Filtra a lista de agendamentos, removendo o agendamento com a hora especificada
    setAppointments(updatedList); // Atualiza a tela!
  };

  // Função para lidar com a mudança de data
  return (
    <div>
      <Header date={selectedDate} setDate={setSelectedDate} />
      <Schedule appointments={filteredAppointments} 
        removeAppointment={removeAppointment}/>

      <NewAppointmentButton onClick={() => setIsFormOpen(true)} />

      {isFormOpen && <NewAppointment onAdd={addAppointment} />}
    </div>
  );
}

export default App;