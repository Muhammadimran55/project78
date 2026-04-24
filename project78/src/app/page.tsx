"use client";
import React from "react";

const balls = [
  { id: 1, name: "Football", price: "$40", img: "/f.jpeg" },
  { id: 2, name: "Cricket Ball", price: "$20", img: "/ff.jpeg" },
  { id: 3, name: "Tennis Ball", price: "$10", img: "/fff.jpeg" },
  { id: 4, name: "Basketball", price: "$35", img: "/ffff.jpeg" },
];

const HomePage = () => {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <h1 className="text-4xl font-bold text-center text-red-700 mb-8">
        Welcome to Ball Store
      </h1>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {balls.map((ball) => (
          <div
            key={ball.id}
            className="bg-white rounded-xl shadow-md p-4 flex items-center gap-6"
          >
            {/* Image Left */}
            <img
              src={ball.img}
              alt={ball.name}
              className="w-28 h-28 object-cover rounded"
            />

            {/* Content Right */}
            <div>
              <h2 className="text-xl font-semibold">{ball.name}</h2>
              <p className="text-gray-600">{ball.price}</p>
              <button className="mt-3 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default HomePage;
