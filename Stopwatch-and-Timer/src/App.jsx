import React, { useState } from "react";

import Stopwatch from "./components/Stopwatch";
import Timer from "./components/Timer";

const App = () => {
  const [selected, setSelected] = useState("timer");

  return (
    <div className=" flex flex-col gap-2 items-center relative min-h-screen bg-[#050816] overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-3xl top-[-150px] left-[-150px]" />

      <div className="absolute w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-3xl bottom-[-150px] right-[-150px]" />

      {/* Navbar */}
      <div className="relative z-20 flex justify-center pt-8 px-4">

        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-2 flex gap-3 shadow-[0_0_30px_rgba(255,255,255,0.08)]">

          {/* Stopwatch Button */}
          <button
            onClick={() => setSelected("stopwatch")}
            className={`px-6 sm:px-8 py-3 rounded-2xl font-bold text-sm sm:text-lg transition-all duration-300 ${
              selected === "stopwatch"
                ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-white shadow-lg scale-105"
                : "text-gray-300 hover:bg-white/10"
            }`}
          >
            ⏱ Stopwatch
          </button>

          {/* Timer Button */}
          <button
            onClick={() => setSelected("timer")}
            className={`px-6 sm:px-8 py-3 rounded-2xl font-bold text-sm sm:text-lg transition-all duration-300 ${
              selected === "timer"
                ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg scale-105"
                : "text-gray-300 hover:bg-white/10"
            }`}
          >
            ⏳ Timer
          </button>

        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {selected === "timer" ? <Timer /> : <Stopwatch />}
      </div>

    </div>
  );
};

export default App;