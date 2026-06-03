import { useState } from "react";

function ProgressBar() {
  const [progress, setProgress] = useState(0);

  // decide color based on value
  function getColor(value) {
    if (value < 40) return "green";
    if (value < 80) return "orange";
    return "red";
  }

  function handleChange(e) {
    const value = Number(e.target.value);
    setProgress(value);
  }

  return (
    <div style={{ width: "400px", margin: "40px auto", textAlign: "center" }}>
      <h2>Progress Bar</h2>

      <input
        type="range"
        min="0"
        max="100"
        value={progress}
        onChange={handleChange}
        style={{ width: "100%" }}
      />

      <p>{progress}%</p>

      {/* Progress bar container */}
      <div
        style={{
          width: "100%",
          height: "30px",
          background: "#eee",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        {/* Progress fill */}
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background: getColor(progress),
            transition: "0.3s ease",
          }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
