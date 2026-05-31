import React from 'react';

const Checkout = () => {
  return (
    <div className="px-4 py-8 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-xl font-medium mb-4">Shipping Information</h3>
          <p className="text-gray-500 italic">Form coming soon...</p>
        </div>
        <div>
          <h3 className="text-xl font-medium mb-4">Order Summary</h3>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-600 italic">No items to summarize.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
