import { useState } from "react";

function AcronymGenerator() {
  const [text, setText] = useState("");
  const [acronym, setAcronym] = useState("");

  function toAcronym(text) {
    // Implement acronym logic here
    const result = text
      .split(" ")
      .filter((text) => text.length > 0)
      .map((text) => text[0].toUpperCase())
      .join(" ");
    return result;
  }

  function textGenerateHandler() {
    setAcronym(toAcronym(text));
  }

  return (
    <>
      <div>
        <h1>Acronym Generator</h1>
        <p>
          An acronym is formed by taking the first letter of each word in a
          phrase and converting them to uppercase.
        </p>

        <div>
          <input
            type="text"
            placeholder="Enter a phrase..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button onClick={textGenerateHandler}>Generate</button>
          <p>Result : {acronym} </p>
        </div>
      </div>
    </>
  );
}
export default AcronymGenerator;
