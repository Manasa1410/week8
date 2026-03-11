
import React from 'react'

function Contact() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">

      <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-center">
        Contact Us
      </h1>

      <p className="text-gray-600 mb-8 text-center max-w-md">
        If you have any questions or feedback, feel free to contact us.
      </p>

      <div className="bg-white shadow-lg rounded-xl p-6 sm:p-8 w-full sm:w-96">

        <p className="mb-3 text-sm sm:text-base">
          <b>Email:</b> support@productstore.com
        </p>

        <p className="mb-3 text-sm sm:text-base">
          <b>Phone:</b> +91 9876543210
        </p>

        <p className="mb-3 text-sm sm:text-base">
          <b>Address:</b> Hyderabad, India
        </p>

      </div>

    </div>
  )
}

export default Contact
