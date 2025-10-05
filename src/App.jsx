import { useState } from "react";
import { Keys } from "./components/buttons";
import { Input } from "./components/input";

export function App() {
  const [input, setInput] = useState("");

  const handleClicked = (char) => {
    if (char === "=") {
      let result = eval(input);
      setInput(result);
    } else if (char === "C") {
      setInput("");
    } else if (char === "X") {
      let newValues = "";
      // for (let i=0 ; i<=input.length - 2 ; i++) {
      //   newValues += input[i];
      // }
      // newValues = input.slice(0, -1) ;  // negative index to count from the end
      newValues = input.slice(0, input.length - 1);
      setInput(newValues);
    } else {
      let newChar = input + char;
      setInput(newChar);
    }
  };

  return (
    <>
      <div className="container flex justify-center items-center">
        <div className="box">
          <Input text={input}></Input>
          <Keys handleClicked={handleClicked}></Keys>
        </div>
      </div>
    </>
  );
}
