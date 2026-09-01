import { useState } from "react";
import "./DateSelector.css";

function DateSelector() {
  const [date, setDate] = useState("2024-01-10");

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