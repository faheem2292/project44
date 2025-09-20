import React from "react";

const JoinPage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-900 px-6">
      <h1 className="text-3xl font-bold mb-6 text-yellow-600">Join ProSports</h1>
      <p className="max-w-md text-center text-gray-600 mb-8">
        Become part of our sports community. Sign up today to access exclusive
        training tips, updates, and resources.
      </p>
      
        <button className="w-auto px-4 py-2 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-600 transition">
          Join
        </button>
      
    </main>
  );
};

export default JoinPage;
