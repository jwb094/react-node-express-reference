import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="min-h-screen w-full bg-gray-300 flex justify-center items-center flex-col gap-10">
        <h1 className="text-5xl font-bold text-gray-800">React , Express, NodeJS</h1>
        <ul className="rounded-2xl shadow-lg p-5 bg-white space-y-3">
          <li></li>
        </ul>
      </div>
    </>
  );
}

export default App;
