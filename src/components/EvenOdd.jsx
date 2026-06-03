import { useState } from "react";

function EvenOrOddChecker() {
  const [num, setNum] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  function checkhandler() {
    setResult(null);
    setLoading(true);
    setTimeout(() => {
      const parsed = parseInt(num, 10);
      if (isNaN(parsed)) {
        setResult("Please enter a valid number");
      } else {
        setResult(
          `The number  ${parsed} is ${parsed % 2 === 0 ? "even" : "odd"}`,
        );
      }
      setLoading(false);
    }, 1000);
  }
  return (
    <div className="even-odd-container">
      <h1 className="title">Even or Odd Checker</h1>

      <input
        className="number-input"
        type="text"
        value={num}
        onChange={(e) => setNum(e.target.value)}
        placeholder="Enter a number"
      />

      <button className="check-button" onClick={checkhandler}>
        Check
      </button>

      <div className="result-area">
        <div className="result">Result appears here :</div>
        <br />
        {loading ? (
          <div className="loading">Checking....</div>
        ) : result !== null ? (
          <div className="result">{result}</div>
        ) : null}
      </div>
    </div>
  );
}

export default EvenOrOddChecker;
