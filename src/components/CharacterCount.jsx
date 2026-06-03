import { useState } from "react";

function CharacterCount() {
  const [maxLength, setMaxlength] = useState(50);
  const [textArea, setTextArea] = useState("");

  const warningLimit = Math.floor(maxLength * 0.9);
  const overLimit = textArea.length > maxLength;
  const charCount = textArea.length;
  const warning = charCount >= warningLimit;
  // function handleChange(e) { }

  return (
    <div className="characterCount">
      <h1>Character Count</h1>
      <p>Track your input length with live character warnings.</p>

      <div className="container">
        <div className="inputs">
          <label>
            Max length:
            <input
              type="number"
              min="0"
              max="1000"
              data-testid="maxlength"
              value={maxLength}
              onChange={(e) => setMaxlength(Number(e.target.value))}
            />
          </label>
        </div>
        <textarea
          className="text"
          placeholder="Start Typing"
          data-testid="textarea"
          value={textArea}
          onChange={(e) => setTextArea(e.target.value)}
        ></textarea>

        <div className="char-info" data-testid="char-info">
          {/*For Example 5/50 */}
          {charCount} / {maxLength}
        </div>

        <div className="warnings">
          {warning && !overLimit && (
            <p className="warning-text" data-testid="warning-text">
              You are close to the limit!
            </p>
          )}
          {/* Show  Overlimit message if limit is exceeded*/}
          {overLimit && (
            <p
              className="error-message"
              data-testid="error-text"
            >{`Limit exceeded by ${charCount - maxLength} characters`}</p>
          )}
        </div>
      </div>
    </div>
  );
}
export default CharacterCount;
