import { useState } from "react";

function AgeCalculator() {
  const [birthDate, setBirthDate] = useState("");
  const [age, setAge] = useState(null);
  const [error, setError] = useState("");

  const caluclateAge = () => {
    if (!birthDate) {
      setError("Please select a date");
      setAge(null);
      return;
    }

    const today = new Date();
    const birth = new Date(birthDate);
    if (birth > today) {
      setError("Birthdate cannot be in the future");
      return;
    }
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      days =
        days + new Date(today.getFullYear(), today.getMonth(), 0).getDate();
      months--;
    }
    if (months < 0) {
      months = months + 12;
      years--;
    }
    setError("");
    setAge({ years, months, days });
  };

  return (
    <div className="container">
      <h2 className="title">Age Cluclator</h2>
      <label className="label" data-testid="label-birthdate">
        Enter/Select a Birth Date
      </label>
      <input
        id="birthdate"
        data-testid=""
        type="date"
        className="input-date"
        value={birthDate}
        onChange={(e) => setBirthDate(e.target.value)}
      />
      <button className="btn-calc" onClick={caluclateAge}>
        Calculate Age
      </button>
      {error && <p className="error-msg">{error}</p>}
      {age && !error && (
        <p className="age-result">
          {age.years} years, {age.months} months, {age.days} days
        </p>
      )}
    </div>
  );
}

export default AgeCalculator;
