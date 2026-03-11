
import {useContext} from 'react'
import {CounterContext} from '../contexts/CounterContext'
import {useTest} from '../store/TestStore'

function B() {

  let {counter1,changeCounter1}=useContext(CounterContext)
  let {counter2,changeCounter2}=useContext(CounterContext)
  console.log("B is rerendered")

  let x=useTest((state)=>state.x)
  let incrementx=useTest((state)=>state.incrementx)
  let incrementxByValue=useTest((state)=>state.incrementxByValue)

  return (
    <div className='text-2xl shadow-2xl p-10 rounded-2xl bg-white border border-gray-200 hover:shadow-3xl transition-all duration-300 w-80'>

      <h1 className='text-3xl font-bold text-purple-600 text-center mb-6'>
        Component B
      </h1>

      <p className='mt-4 text-gray-700'>
        Counter1: <span className='font-semibold text-blue-500'>{counter1}</span>
      </p>

      <p className='mt-3 text-gray-700'>
        Counter2: <span className='font-semibold text-blue-500'>{counter2}</span>
      </p>

      <button
        onClick={changeCounter1}
        className='bg-blue-500 hover:bg-blue-600 text-white p-3 mt-5 rounded-xl mx-2 shadow-md transition'>
        changeCounter1
      </button>

      <button
        onClick={changeCounter2}
        className='bg-indigo-500 hover:bg-indigo-600 text-white p-3 mt-5 rounded-xl shadow-md'>
        changeCounter2
      </button>

      <div className='mt-6 border-t pt-4'>

        <p className='mt-3 text-gray-700'>
          x val: <span className='font-semibold text-green-600'>{x}</span>
        </p>

        <button
          onClick={incrementx}
          className='bg-green-500 hover:bg-green-600 text-white p-3 mt-5 rounded-xl mx-2 shadow-md'>
          incrementx
        </button>

        <button
          onClick={()=>incrementxByValue(100)}
          className='bg-teal-500 hover:bg-teal-600 text-white p-3 mt-5 rounded-xl mx-2 shadow-md'>
          incrementxByValue
        </button>

      </div>

    </div>
  )
}

export default B

