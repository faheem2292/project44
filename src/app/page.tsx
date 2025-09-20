import React from "react";
import Link from "next/link";

const SportsPage = () => {
  return (
    <main className="min-h-screen bg-gray-100 text-white">
      {/* Navbar */}
      <nav className="flex justify-center items-center py-4 bg-black bg-opacity-70 fixed w-full z-10">
        <h1 className="text-2xl font-bold text-yellow-400">ProSports</h1>
      </nav>

      {/* Hero Section with Background Image */}
      <section
        className="h-screen flex items-center justify-center bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517649763962-0c623066013b')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative text-center px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Fuel Your Passion for Sports
          </h2>
          <p className="max-w-xl mx-auto text-gray-200 mb-6">
            Get the latest updates, training tips, and inspiring stories from
            the world of sports.
          </p>
          <Link href="/join">
            <button className="px-6 py-2 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-600 transition">
              Join Now
            </button>
          </Link>
        </div>
      </section>

      {/* Extra Image + Text Section */}
      <section className="flex flex-col md:flex-row items-center justify-center px-8 py-16 gap-10 bg-white text-gray-900">
        <img
          src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1"
          alt="Training"
          className="w-full md:w-1/2 rounded-lg shadow"
        />
        <div className="max-w-md text-center md:text-left">
          <h3 className="text-2xl font-bold mb-4">Train Like a Pro</h3>
          <p className="text-gray-600 mb-4">
            Access expert workouts and techniques designed to improve your
            strength, stamina, and skills.
          </p>
          <button className="px-5 py-2 bg-yellow-500 text-black rounded-lg hover:bg-yellow-600 transition">
            Learn More
          </button>
        </div>
      </section>
    </main>
  );
};

export default SportsPage;
