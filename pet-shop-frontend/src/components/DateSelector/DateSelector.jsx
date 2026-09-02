import { useState } from "react";
import "./DateSelector.css";

// Componente DateSelector para selecionar a data
function DateSelector({ date, setDate }) {
return (
    <input
      type="date"
      className="dateInput"
      value={date}
      onChange={(event) => setDate(event.target.value)}
    />
  );
}

export default DateSelector;