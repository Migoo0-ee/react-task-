import { useState, useEffect } from "react";

function CharacterCounter() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("Too short");

  useEffect(() => {
    if (text.length < 10) {
      setStatus("Too short");
    } else if (text.length <= 20) {
      setStatus("Good");
    } else {
      setStatus("Too long");
    }
  }, [text]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    if (value.length <= 30) {
      setText(value);
    }
  };

  return (
    <>
      <input 
        type="text" 
        value={text} 
        onChange={handleInputChange} 
        placeholder="Type here..." 
      />
      <p>Count: {text.length}</p>
      <p>Status: {status}</p>
    </>
  );
}

export default CharacterCounter;