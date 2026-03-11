import React from "react";

function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      
      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        Welcome to User Management App
      </h1>

      <p className="text-gray-600 mb-8 text-center max-w-md">
        This application helps you manage users easily. You can view, add, and
        manage user details in a simple and efficient way.
      </p>

      <img
        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        alt="users"
        className="w-64 h-64 object-contain"
      />

    </div>
  );
}

export default Home;