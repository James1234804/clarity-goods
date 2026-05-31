import React from 'react';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
        Curated Clarity for Your Life
      </h1>
      <p className="text-xl text-gray-600 max-w-2xl mb-8">
        Premium phone accessories and home organization essentials, 
        carefully selected for the modern home.
      </p>
      <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
        Shop Collection
      </button>
    </div>
  );
};

export default Home;
