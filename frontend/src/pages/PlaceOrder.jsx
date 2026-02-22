import React from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../components/Title';

const PlaceOrders = () => {
  const navigate = useNavigate();

  const handleGoToOrders = () => {
    navigate('/orders');
  };

  return (
    <div className="pt-20 px-6 sm:px-20 text-center">
      <Title text1="PLACE" text2="ORDER" />
      <p className="text-lg mt-4">Thank you for your order! 🎉</p>
      <p className="text-gray-600 mt-2">We'll process your items and send a confirmation soon.</p>

      <button
        onClick={handleGoToOrders}
        className="mt-6 bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
      >
        Go to Orders
      </button>
    </div>
  );
};

export default PlaceOrders;
