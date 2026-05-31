import React from 'react';

const OrderConfirmation = () => {
  return (
    <div className="px-4 py-16 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Order Confirmed!</h2>
      <p className="text-xl text-gray-600 mb-8">
        Thank you for your purchase. We're getting your order ready.
      </p>
      <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
        Return to Home
      </button>
    </div>
  );
};

export default OrderConfirmation;
