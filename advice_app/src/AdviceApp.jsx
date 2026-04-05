import React, { useEffect, useState } from "react";
import "./Advice.css";

export const AdviceApp = () => {
  const [advice, setAdvice] = useState("Plase Click Button to Get Advice");
  const [count, setCount] = useState(0);

  async function getAdvice() {
    const res = await fetch("https://api.adviceslip.com/advice");
    const data = await res.json();
    setAdvice(data.slip.advice);
    setCount((c) => c + 1);
  }

  useEffect(() => {
    getAdvice();
  }, []);
  return (
    <div>
      <h3>{advice}</h3>
      <button onClick={getAdvice}>Get Advice</button>
      <p>
        You Have Read <b>{count}</b> Pieces Of Advice
      </p>
    </div>
  );
};
