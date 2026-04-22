import { useState } from "react";

function App() {
  const [input, setInput] = useState("");

  const click = (value) => {
    setInput(input + value);
  };

  const result = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const clear = () => {
    setInput("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Calculator</h1>

      <input
        type="text"
        value={input}
        readOnly
        style={{ width: "220px", height: "40px", fontSize: "20px" }}
      />

      <br /><br />

      <button onClick={clear}>C</button>
      <button onClick={() => click("/")}>/</button>
      <button onClick={() => click("*")}>*</button>
      <button onClick={() => click("-")}>-</button>

      <br /><br />

      <button onClick={() => click("7")}>7</button>
      <button onClick={() => click("8")}>8</button>
      <button onClick={() => click("9")}>9</button>
      <button onClick={() => click("+")}>+</button>

      <br /><br />

      <button onClick={() => click("4")}>4</button>
      <button onClick={() => click("5")}>5</button>
      <button onClick={() => click("6")}>6</button>

      <br /><br />

      <button onClick={() => click("1")}>1</button>
      <button onClick={() => click("2")}>2</button>
      <button onClick={() => click("3")}>3</button>

      <br /><br />

      <button onClick={() => click("0")}>0</button>
      <button onClick={() => click(".")}>.</button>
      <button onClick={result}>=</button>
    </div>
  );
}

export default App;

