import React from 'react'
import A from './components/A'
import B from './components/B'
import C from './components/C'

function App() {
  return (
    <div className='flex flex-col sm:flex-row justify-around items-center mt-16 gap-6 px-4'>
      <A/>
      <B/>
      <C/>
    </div>
  )
}

export default App