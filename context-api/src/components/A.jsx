
import {useContext,useRef,useEffect} from 'react'
import {CounterContext} from '../contexts/CounterContext'
import {UserContext} from '../contexts/UserContext'

function A() {

  let {counter1,changeCounter1}=useContext(CounterContext)
  let {counter2,changeCounter2}=useContext(CounterContext)
  let {user,changeUser}=useContext(UserContext)
  console.log("A is rerendered")
  
  let inputRef=useRef(null)

  useEffect(()=>{
        inputRef.current.focus()
  },[])

  return (
    <div className='text-2xl shadow-2xl p-10 rounded-2xl bg-white border border-gray-200 hover:shadow-3xl transition-all duration-300 w-80'>

      <h1 className='text-3xl font-bold text-blue-600 text-center mb-6'>Component A</h1>

      <p className='mt-4 text-gray-700'>Counter1 : <span className='font-semibold text-blue-500'>{counter1}</span></p>

      <p className='mt-3 text-gray-700'>Counter2 : <span className='font-semibold text-blue-500'>{counter2}</span></p>

      <button 
        onClick={changeCounter1} 
        className='bg-blue-500 hover:bg-blue-600 text-white p-3 mt-5 rounded-xl mx-2 shadow-md transition'>
        changeCounter1
      </button>

      <button 
        onClick={changeCounter2} 
        className='bg-indigo-500 hover:bg-indigo-600 text-white p-3 mt-5 rounded-xl shadow-md transition'>
        changeCounter2
      </button>

      <div className='mt-6 border-t pt-4'>
        <p className='text-gray-700'>User name: <span className='font-semibold'>{user.name}</span></p>
        <p className='text-gray-700'>User age: <span className='font-semibold'>{user.age}</span></p>
        <p className='text-gray-700'>User email: <span className='font-semibold'>{user.email}</span></p>
      </div>

      <button 
        onClick={changeUser} 
        className='bg-green-500 hover:bg-green-600 text-white p-3 mt-5 rounded-xl shadow-md transition'>
        change age
      </button>

      <input 
        ref={inputRef} 
        type="text" 
        placeholder='Type something...' 
        className='border-2 border-gray-300 rounded-lg my-6 p-2 w-full focus:outline-none focus:border-blue-500'
      />

    </div>
  )
}

export default A

