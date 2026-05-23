import React from 'react'
import Board from './components/Board'
import { useState } from 'react';

const App = () => {
  const [state, setState] = useState(Array.from({length: 9}).fill(""));
  
  return (
    // <div className='bg-slate-900 text-white h-screen'>
      <Board state={state} setState={setState} />
    // </div>
  )
}

export default App