import { useState } from "react";

function ChipsInput() {
  const [input, setInput] = useState("");
  const [chips, setChips] = useState([]);

  function handleKeyPress(e) {
    if (e.key === "Enter" && input.trim() !== "") {
      setChips((prev) => [...prev, input]);
      setInput("");
    }
  }

  function handleDeleteChips(index) {
    const copyChips = [...chips];
    copyChips.splice(index, 1);
    setChips(copyChips);
  }

  return (
    <>
      <div className="form-container">
        <input
          type="text"
          placeholder="Enter Chips"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          name="Chips"
          onKeyDown={(e) => handleKeyPress(e)}
        />
        <div style={{ display: "flex" }}>
          {chips.map((chip, index) => (
            <span
              key={index}
              style={{
                backgroundColor: "gray",
                color: "white",
                padding: "4px 10px",
                margin: "3px",
              }}
            >
              {chip}
              <button
                style={{ color: "red" }}
                onClick={() => handleDeleteChips(index)}
              >
                X
              </button>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

export default ChipsInput;
