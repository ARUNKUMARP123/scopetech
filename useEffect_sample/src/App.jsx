import { useEffect } from "react";
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [times, setTimes] = useState(0);

  // //No Dependencies:
  // useEffect(()=>{
  //   console.log("I am No Dependencies useEffect");
  // });


  //   //Empty Dependencies Array:
  // useEffect(()=>{
  //   console.log("I am Empty Dependencies useEffect");
  // },[]);


  // //State Dependencies Array:
  // useEffect(()=>{
  //   console.log("I am State Dependencies useEffect");
  // },[count]);

  // //On Mount CleanUp code:
  // useEffect(()=>{
  //   console.log("Mounted");
  //   return ()=> console.log("Un-Mounted");
  // },[]);


  // //Re-Render CleanUp code:
  // useEffect(() => {
  //   console.log("Re-Render");
  //   return () => console.log("Re-Render cleanUp");
  // });


   // //State Counter  CleanUp code:
  // useEffect(()=>{
  //   console.log("I am State counter");
  //   return () => console.log("Re-Render cleanUp");
  // },[count]);

  useEffect(()=>{
    const random = Math.floor(Math.random()*1000) 
    const timer= setInterval(()=>{
      console.log(`${random}-Re-render`);
    },1000);
    return ()=> clearInterval(timer);
  })
  return (
    <>
      <h3>Count : {count}</h3>
      <h3>Count : {times}</h3>
      <button onClick={() => setCount((value) => value + 1)}>+</button>
      <button onClick={() => setCount((value) => value - 1)}>-</button>
      <button onClick={() => setTimes((value) => value + 1)}>T</button>
    </>
  );
}

export default App;
