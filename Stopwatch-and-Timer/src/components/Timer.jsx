import React, { useEffect, useRef, useState } from "react";

const Timer = () => {
  const [running, setRunning] = useState(false);
  const [input, setInput] = useState("");
  const [totalSecond, setTotalSecond] = useState(0);
  const [initialTime, setInitialTime] = useState(0);

  const intervalRef = useRef(null);

  // Start / Pause
  const handleStartPause = () => {
    if (totalSecond === 0 && input) {
      const time = Number(input) * 60;

      setTotalSecond(time);
      setInitialTime(time);

      setInput("");
      setRunning(true);

      return;
    }

    setRunning((prev) => !prev);
  };

  // Reset
  const handleReset = () => {
    setRunning(false);
    setTotalSecond(0);
    setInitialTime(0);
    setInput("");
    clearInterval(intervalRef.current);
  };

  // Quick Timer
  const setQuickTimer = (min) => {
    setRunning(false);

    const time = min * 60;

    setTotalSecond(time);
    setInitialTime(time);
  };

  // Timer Logic
  useEffect(() => {
    if (running && totalSecond > 0) {
      intervalRef.current = setInterval(() => {
        setTotalSecond((prev) => prev - 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    if (totalSecond === 0) {
      setRunning(false);
    }

    return () => clearInterval(intervalRef.current);
  }, [running, totalSecond]);

  // Format
  const minutes = Math.floor(totalSecond / 60);
  const seconds = totalSecond % 60;

  const format = (value) => value.toString().padStart(2, "0");

  // Ring Config
  const radius = 160;
  const stroke = 12;

  const normalizedRadius = radius - stroke * 2;

  const circumference = normalizedRadius * 2 * Math.PI;

  // Progress
  const progress =
    initialTime > 0
      ? totalSecond / initialTime
      : 0;

  const strokeDashoffset =
    circumference - progress * circumference;

  return (
    <>
      {/* Main Card */}
      <div className="relative z-10 w-full max-w-[500px] backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[40px] shadow-[0_0_40px_rgba(255,255,255,0.08)] px-6 sm:px-10 py-10 flex flex-col items-center">

        {/* Heading */}
        <h1 className="text-white text-3xl sm:text-5xl font-bold tracking-[5px] mb-8">
          TIMER
        </h1>

        {/* Input */}
        <div className="w-full mb-6">
          <input
            type="number"
            min="1"
            placeholder="Enter minutes"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 backdrop-blur-xl"
          />
        </div>

        {/* Quick Buttons */}
        <div className="grid grid-cols-4 gap-3 mb-10 w-full">
          {[5, 10, 15, 30].map((time) => (
            <button
              key={time}
              onClick={() => setQuickTimer(time)}
              className="py-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-gradient-to-r hover:from-cyan-500 hover:to-pink-500 transition-all duration-300 font-semibold"
            >
              {time}m
            </button>
          ))}
        </div>

        {/* Ring Section */}
        <div className="relative flex items-center justify-center">

          {/* SVG Ring */}
          <svg
            height={radius * 2}
            width={radius * 2}
            className="rotate-[-90deg]"
          >

            {/* Background Ring */}
            <circle
              stroke="rgba(255,255,255,0.08)"
              fill="transparent"
              strokeWidth={stroke}
              r={normalizedRadius}
              cx={radius}
              cy={radius}
            />

            {/* Animated Progress Ring */}
            <circle
              stroke="url(#gradient)"
              fill="transparent"
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={`${circumference} ${circumference}`}
              strokeDashoffset={strokeDashoffset}
              r={normalizedRadius}
              cx={radius}
              cy={radius}
              className="transition-all duration-1000"
            />

            {/* Gradient */}
            <defs>
              <linearGradient id="gradient">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>

          {/* Timer Inside Ring */}
          <div className="absolute flex flex-col items-center justify-center text-white">

            <div className="flex items-end gap-2">

              <span className="text-4xl sm:text-6xl font-mono font-bold">
                {format(minutes)}
              </span>

              <span className="text-3xl sm:text-5xl text-cyan-300 mb-1">
                :
              </span>

              <span className="text-4xl sm:text-6xl font-mono font-bold">
                {format(seconds)}
              </span>

            </div>

            <div className="mt-3 text-pink-300 tracking-[4px] uppercase text-sm">
              Countdown
            </div>

          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 mt-12 w-full justify-center">

          <button
            onClick={handleStartPause}
            className={`px-8 py-4 rounded-2xl text-white font-bold text-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl ${
              running
                ? "bg-gradient-to-r from-yellow-400 to-orange-500"
                : "bg-gradient-to-r from-emerald-400 to-green-600"
            }`}
          >
            {running ? "Pause" : "Start"}
          </button>

          <button
            onClick={handleReset}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold text-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl"
          >
            Reset
          </button>

        </div>
      </div>
    </>
  );
};

export default Timer;