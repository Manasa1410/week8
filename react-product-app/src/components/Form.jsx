import React from 'react'

function Form({searchvalue , setSearchType}) {
  return (
    <div className="flex justify-center mt-6">
        <form className='flex items-center gap-4 bg-white shadow-lg border border-gray-200 px-6 py-4 rounded-2xl w-150'>

            <div className="flex-1">
               <input 
                  type="search"
                  placeholder="Search here..."
                  onChange={searchvalue}
                  className='w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700'
               />
            </div>

            <div>
              <select 
                onChange={(e)=>setSearchType(e.target.value)}
                className="px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
              >
                <option>Title</option>
                <option>price</option>
                <option>category</option>
              </select>
            </div>

        </form>
    </div>
  )
}

export default Form