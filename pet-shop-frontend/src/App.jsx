import { useEffect, useState } from "react";

import "./App.css";
import Header from "./components/header/Header.jsx";
import Schedule from "./components/Schedule/Schedule.jsx";
import NewAppointment from "./components/NewAppointment/NewAppointment.jsx";
import { NewAppointmentButton } from './components/NewAppointmentButton/NewAppointmentButton.jsx';
// import initialAppointments from './data/appointments.js';

function App() {

  // const [appointments, setAppointments] = useState(initialAppointments); // Estado de appointments

  const [appointments, setAppointments] = useState([]); // Estado de appointments
  const [isFormOpen, setIsFormOpen] = useState(false); // Estado para controlar a exibição do formulário de novo agendamento

  // Obtém a data de hoje no formato YYYY-MM-DD, usando o fuso horário do usuário (toISOString usaria UTC)
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const today = `${now.getFullYear()}-${month}-${day}`;
  const [selectedDate, setSelectedDate] = useState(today); // Estado para controlar a data selecionada

  // Filtra os agendamentos com base na data selecionada
  const filteredAppointments = appointments.filter(
    (app) => app.date === selectedDate
  );

  // Função para adicionar novo agendamento -------------------------->
  // function addAppointment(newAppointment) {
  //   setAppointments([...appointments, newAppointment]); // Atualiza a lista de agendamentos com o novo agendamento
  //   setIsFormOpen(false); // Fecha o modal após adicionar o agendamento
  // }

  // Função para remover um agendamento com base na hora ------------->
  // const removeAppointment = (timeToRemove) => {
  //   const updatedList = appointments.filter((app) => app.time !== timeToRemove); // Filtra a lista de agendamentos, removendo o agendamento com a hora especificada
  //   setAppointments(updatedList); // Atualiza a tela!
  // };

  // Função para remover um agendamento pelo ID ---------------------->
  const removeAppointment = (id) => {
    fetch(`http://localhost:8081/appointments/${id}`, {
      method: "DELETE"
    })
      .then((response) => {
        if (!response.ok) throw new Error(`Erro ${response.status}`);
        // Só tira da tela depois que o backend confirmou a remoção
        setAppointments((current) => current.filter((app) => app.id !== id));
      })
      .catch((error) => {
        console.error(error);
        alert("Não foi possível remover o agendamento.");
      });
  };

  // Função para adicionar novo agendamento -------------------------->
  const addAppointment = (newAppointment) => {
    fetch("http://localhost:8081/appointments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newAppointment)
    })
      .then((response) => {
        if (!response.ok) throw new Error(`Erro ${response.status}`);
        return response.json();
      })
      .then((savedAppointment) => {
        // Usa o agendamento devolvido pelo backend, que já vem com o ID
        setAppointments((current) => [...current, savedAppointment]);
        setIsFormOpen(false);
      })
      .catch((error) => {
        console.error(error);
        alert("Não foi possível salvar o agendamento. Confira os campos e tente novamente.");
      });
  };

  // Busca os agendamentos no backend ao abrir a página ------------->
  useEffect(() => {
      fetch("http://localhost:8081/appointments")
          .then(response => response.json())
          .then(data => {
              setAppointments(data);
              // console.log(data) // Para verificar os dados recebidos do backend
          });
  }, []);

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