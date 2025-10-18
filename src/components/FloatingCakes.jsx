import React, { useEffect, useState } from "react";

const FloatingCakes = () => {
  const [cakes] = useState(["🎂", "🎉"]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {Array.from({ length: 10 }).map((_, i) => (
        <span
          key={i}
          className="absolute text-2xl animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 0.5}s`,
          }}
        >
          {cakes[Math.floor(Math.random() * cakes.length)]}
        </span>
      ))}
    </div>
  );
};

export default FloatingCakes;
