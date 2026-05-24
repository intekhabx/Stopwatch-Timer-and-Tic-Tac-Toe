import React, { useEffect, useRef, useState } from 'react'

const Stopwatch = () => {
  const [running, setRunning] = useState(false)
  const [stopwatchCurrTime, setStopwatchCurrTime] = useState(0)

  const startTimeRef = useRef(0)
  const intervalRef = useRef(null)

  const handleReset = () => {
    setRunning(false)
    setStopwatchCurrTime(0)
    startTimeRef.current = 0
    clearInterval(intervalRef.current)
  }

  useEffect(() => {
    if (running) {
      startTimeRef.current = Date.now() - stopwatchCurrTime

      intervalRef.current = setInterval(() => {
        setStopwatchCurrTime(Date.now() - startTimeRef.current)
      }, 50)
    }

    return () => clearInterval(intervalRef.current)
  }, [running])

  // Time Format
  const milisecond = Math.floor((stopwatchCurrTime % 1000) / 10)
  const seconds = Math.floor((stopwatchCurrTime / 1000) % 60)
  const minutes = Math.floor((stopwatchCurrTime / 1000 / 60) % 60)

  const format = (value) => value.toString().padStart(2, "0")

  // Ring Config
  const radius = 160
  const stroke = 12
  const normalizedRadius = radius - stroke * 2
  const circumference = normalizedRadius * 2 * Math.PI

  const progress = seconds / 60

  const strokeDashoffset =
    circumference - progress * circumference

  return (
    <>

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-[500px] backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[40px] shadow-[0_0_40px_rgba(255,255,255,0.08)] px-6 sm:px-10 py-10 flex flex-col items-center">

        {/* Heading */}
        <h1 className="text-white text-3xl sm:text-5xl font-bold tracking-[5px] mb-10">
          STOPWATCH
        </h1>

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
              className="transition-all duration-75"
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

            <div className="mt-2 text-xl sm:text-2xl font-mono text-pink-300 tracking-widest">
              {format(milisecond)}
            </div>

          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 mt-12 w-full justify-center">

          <button
            onClick={() => setRunning(!running)}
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
  )
}

export default Stopwatch