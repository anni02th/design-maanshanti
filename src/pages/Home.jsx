import React from 'react';

function Home() {
  return (
    <div className="home-container">
      <h1 className="text-5xl font-bold text-center mt-10">Welcome to Maanshanti</h1>
      <p className="text-lg text-center mt-4">
        Your trusted space for mental wellness and healing. Explore our services and resources to support your mental health journey.
      </p>
      <div className="flex justify-center mt-8">
        <a href="/about" className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">Learn More About Us</a>
      </div>
    </div>
  );
}

export default Home;