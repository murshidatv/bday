import React from "react";
import HeroSection from "../components/HeroSection";
import MemoryGallery from "../components/MemoryGallery";
import FloatingCakes from "../components/FloatingCakes";
import Footer from "../components/Footer";


const Home = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
    
      <HeroSection />
  <FloatingCakes/>
      <MemoryGallery />

      <Footer />
    </div>
  );
};

export default Home;
