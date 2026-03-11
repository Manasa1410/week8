
import {useContext} from 'react'
import {CounterContext} from '../contexts/CounterContext'
import {useTest} from '../store/TestStore.js'

function C() {

  let {counter1,changeCounter1}=useContext(CounterContext)
  console.log("C is rerendered")

  let y=useTest((state)=>state.y)
  let incrementy=useTest((state)=>state.incrementy)
  let user=useTest((state)=>state.user)
  let updateUser=useTest((state)=>state.updateUser)

  return (
    <div className='text-2xl shadow-2xl p-10 rounded-2xl bg-white border border-gray-200 hover:shadow-3xl transition-all duration-300 w-80'> 

      <h1 className='text-3xl font-bold text-pink-600 text-center mb-6'>
        Component C
      </h1>

      <p className='mt-4 text-gray-700'>
        Counter1: <span className='font-semibold text-blue-500'>{counter1}</span>
      </p>

      <button
        onClick={changeCounter1}
        className='bg-blue-500 hover:bg-blue-600 text-white p-3 mt-5 rounded-xl shadow-md'>
        changeCounter1
      </button>

      <div className='mt-6 border-t pt-4'>

        <p className='mt-3 text-gray-700'>
          y val: <span className='font-semibold text-purple-600'>{y}</span>
        </p>

        <button
          onClick={incrementy}
          className='bg-purple-500 hover:bg-purple-600 text-white p-3 mt-5 rounded-xl shadow-md'>
          incrementy
        </button>

      </div>

      <div className='mt-6 border-t pt-4'>

        <p className='mt-3 text-gray-700'>
          name: <span className='font-semibold'>{user.name}</span>
        </p>

        <p className='mt-3 text-gray-700'>
          age: <span className='font-semibold'>{user.age}</span>
        </p>

        <button
          onClick={updateUser}
          className='bg-pink-500 hover:bg-pink-600 text-white p-3 mt-5 rounded-xl shadow-md'>
          updateUser
        </button>

      </div>

    </div>
  )
}

export default C

