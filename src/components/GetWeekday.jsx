import { useState } from "react";

export default function GetWeekday() {
  const [dateInput, setDateInput] = useState("");
  const [result, setResult] = useState("");

  const findWeekDay = () => {
    if (!dateInput) return;
    const date = new Date(dateInput);
    const options = { weekday: "long" };
    const dayName = date.toLocaleDateString("en-us", options);
    setResult(dayName);
  };
  return (
    <div className="container">
      <h1>Get Weekday</h1>
      <input
        type="date"
        data-testid="date-input"
        value={dateInput}
        onChange={(e) => setDateInput(e.target.value)}
      />
      <button data-testid="find-day-btn" onClick={findWeekDay}>
        Find Day
      </button>

      {result && (
        <div className="result" data-testid="result">
          That date falls on <strong>{result}</strong>
        </div>
      )}
    </div>
  );
}
