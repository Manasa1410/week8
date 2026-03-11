import React from 'react'

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">

      <h1 className="text-5xl font-bold text-gray-800 mb-6">
        Welcome to Our Product Store
      </h1>

      <p className="text-lg text-gray-600 mb-8">
        Find the best products at the best prices.
      </p>

      <img
        src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da"
        alt="shopping"
        className="w-[60%] rounded-2xl shadow-lg"
      />

    </div>
  )
}

export default Home