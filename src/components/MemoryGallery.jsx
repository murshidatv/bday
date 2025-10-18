
import React from "react";
import memoryImages from "../assets/memoryImages.js";

const quotes = [
  "Every picture tells a story.",
  "Smiles are timeless, memories are priceless.",
  "Happiness captured forever.",
  "Moments that make life beautiful.",
  "The laughter that echoes in silence.",
  "Friends make memories unforgettable.",
  "Simple moments, endless memories.",
  "A day to remember, always.",
  "Love, laughter, and little moments.",
  "Cherish every second, it won’t come back.",
  "A smile worth a thousand words.",
  "The joy in this frame is real.",
  "Every photo is a piece of our heart.",
  "Memories that never fade.",
  "Happiness in small things.",
  "A moment frozen in time.",
  "New beginnings..",
  "The best memories come from simple days.",
];

const MemoryGallery = () => {
  return (
    <div className="mt-10 text-center">
      <h2 className="text-3xl font-bold mb-4 text-purple-600">
        ✨ Special Memories ✨
      </h2>

      {/* Responsive grid*/}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-4">
        {memoryImages.map((img, index) => (
          <div
            key={index}
            className="rounded-2xl shadow-lg overflow-hidden bg-white hover:scale-105 transition-transform duration-300"
          >
            <div className="w-full h-64 sm:h-64 md:h-72 lg:h-80 flex items-center justify-center bg-gray-100">
              <img
                src={img}
                alt={`Memory ${index + 1}`}
                className="w-full h-full object-contain sm:object-cover"
              />
            </div>
            <p className="p-3 text-gray-700 text-sm italic">
              {quotes[index] || "A beautiful memory to treasure forever."}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MemoryGallery;

