import "./Header.css";
import DateSelector from "../DateSelector/DateSelector.jsx";

function Header({ date, setDate }) {
  return (
    <header className="headerContainer">
      <h1 className="logo">MUNDO PET</h1>
      
      {/* Container que segura o título na esquerda e o botão na direita */}
      <div className="headerContent">
        <div className="titleWrapper">
          <h2 className="headerTitle">Sua agenda</h2>
          <p className="headerSubtitle">
            Aqui você pode ver todos os clientes e serviços agendados para hoje.
          </p>
        </div>
        
        <DateSelector date={date} setDate={setDate} />
      </div>
    </header>
  );
}

export default Header;