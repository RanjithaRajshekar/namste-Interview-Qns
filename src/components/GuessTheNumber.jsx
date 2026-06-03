import { useState } from "react";

function GuessTheNumber() {
  const generateRandom = () => Math.floor(Math.random() * 100) + 1;
  const [numToGuess, setNumToGuess] = useState(generateRandom);
  const [numGuess, setNumGuess] = useState("");
  const [message, setMessage] = useState("");
  const [attempts, setAttempts] = useState(0);
  // Function to handle guess checking

  const handleGuess = () => {
    const num = parseInt(numGuess);
    if (isNaN(num) || num < 1 || num > 100) {
      return setMessage("Please enter a number between 1 and 100");
    }
    setAttempts(attempts + 1);
    if (num === numToGuess) {
      setMessage(
        `Congratulations! You guessed the number in ${attempts} attempts`,
      );
    } else if (num > numToGuess) {
      setMessage("Too high");
    } else {
      setMessage("Too Low");
    }
  };

  // Function to reset the game
  const resetGame = () => {
    setNumToGuess(generateRandom());
    setNumGuess("");
    setMessage("");
    setAttempts(0);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        margin: "50px 0",
      }}
    >
      <h2>Guess the Number</h2>
      <input
        placeholder="Enter a number between 1 and 100"
        style={{ width: "300px", padding: "5px" }}
        id="guess-input"
        value={numGuess}
        onChange={(e) => setNumGuess(e.target.value)}
      />
      <br />
      <div style={{ display: "flex", margin: "10px" }}>
        <button onClick={resetGame}>Reset Game</button>
        <button onClick={handleGuess}>Check Guess</button>
      </div>
      <h2>{message}</h2>
      <h5>{attempts} attempts</h5>
    </div>
  );
}

export default GuessTheNumber;
