import { useEffect, useState } from "react";

function AutoSaveInput() {
  const [text, setText] = useState(localStorage.getItem("savedText") || "");

  //auto save whenever text changes
  useEffect(() => {
    localStorage.setItem("savedText", text);
  }, [text]);

  function deleteInputHandler() {
    setText("");
    localStorage.removeItem("savedText");
  }
  return (
    <div>
      <h1>Auto Save Input</h1>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text here"
      />
      <br />
      <br />
      <p>{text}</p>
      <br />
      <br />
      <button onClick={deleteInputHandler}>Remove</button>

      {/* your code here  */}
    </div>
  );
}

export default AutoSaveInput;
