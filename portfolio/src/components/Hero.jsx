import { useEffect, useState } from "react";

export default function Hero() {
  const text = "MERN Stack Developer";
  const [display, setDisplay] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplay(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="vh-100 d-flex align-items-center text-center bg-primary text-white">
      <div className="container">
        <h1 className="display-4">Hi, I'm Arunkumar</h1>
        <h3>{display}</h3>
        <a href="#contact" className="btn btn-light mt-3">Hire Me</a>
      </div>
    </section>
  );
}