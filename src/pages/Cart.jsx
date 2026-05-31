import React from 'react';

const Cart = () => {
  return (
    <div className="px-4 py-8 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Your Cart</h2>
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <p className="text-gray-600 mb-6">Your cart is currently empty.</p>
        <button className="text-black font-medium underline underline-offset-4">
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default Cart;
