import { useState } from "react";
import "./NewAppointment.css";

export default function NewAppointment({ onAdd }) {

  // Estados para armazenar os valores dos campos do formulário
  const [pet, setPet] = useState("");
  const [tutor, setTutor] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // Função para lidar com o envio do formulário 
  const handleSubmit = (event) => {
    event.preventDefault(); // Evita que a página recarregue (comportamento padrão do HTML)

    // Objeto com os dados do novo agendamento
    const newAppointment = {
      pet: pet,
      tutor: tutor,
      telephone: phone, // Mesmo nome do campo no backend
      service: service,
      date: date,
      time: time
    };
    
    // Garante que onAdd existe antes de chamá-lo
      if (typeof onAdd === "function") {
        onAdd(newAppointment);
      } else {
        console.error("A prop onAdd não foi passada para o NewAppointment!");
      }

    // Aqui você pode adicionar a lógica para salvar o agendamento, como enviar para uma API ou armazenar localmente
    console.log("Objeto pronto para ser salvo:", newAppointment);

    // Não limpa os campos aqui: se o envio falhar, os dados continuam no formulário.
    // Se der certo, o formulário é fechado e começa vazio na próxima abertura.
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Agende um atendimento</h2>
        <p>Preencha os dados do cliente para realizar o agendamento:</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nome do tutor</label>
            <input 
              type="text" 
              placeholder="Helena Souza" 
              value={tutor} 
              onChange={(e) => setTutor(e.target.value)} 
            />
          </div>

          <div className="form-group">
            <label>Nome do pet</label>
            <input 
              type="text" 
              placeholder="Cheddar" 
              value={pet} 
              onChange={(e) => setPet(e.target.value)} 
            />
          </div>

          <div className="form-group">
            <label>Telefone</label>
            <input 
              type="text" 
              placeholder="(00) 0 0000-0000" 
              value={phone} // 4. Conectado ao input
              onChange={(e) => setPhone(e.target.value)} 
            />
          </div>

          <div className="form-group">
            <label>Descrição do serviço</label>
            <input 
              type="text" 
              placeholder="Banho e tosa" 
              value={service} 
              onChange={(e) => setService(e.target.value)} 
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Data</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Hora</label>
              <input 
                type="time" 
                value={time} 
                onChange={(e) => setTime(e.target.value)} 
              />
            </div>
          </div>

          <button type="submit" className="btn-agendar">
            AGENDAR
          </button>
        </form>
      </div>
    </div>
  );
}