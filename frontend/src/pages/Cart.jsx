import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import { assets } from '../assets/assets';

const Cart = () => {
  const {
    products,
    currency,
    cartItems,
    updateQuantity,
    delivery_fee,
  } = useContext(ShopContext);
  const navigate = useNavigate();

  const cartData = Object.entries(cartItems).map(([id, quantity]) => ({
    _id: id,
    quantity,
  }));

  const subtotal = cartData.reduce((acc, item) => {
    const product = products.find((p) => p._id === item._id);
    return product ? acc + product.price * item.quantity : acc;
  }, 0);

  const handleCheckout = () => {
    if (cartData.length === 0) return alert("Your cart is empty!");

    // Navigate to PlaceOrders.jsx
    navigate('/placeorder');
  };

  return (
    <div className="border-t pt-14 px-4 sm:px-10">
      <div className="text-2xl mb-3">
        <Title text1={'YOUR'} text2={'CART'} />
      </div>

      {cartData.length === 0 ? (
        <p className="text-gray-500 text-sm mt-4">Your cart is empty.</p>
      ) : (
        <>
          <div className="mb-6">
            {cartData.map((item, index) => {
              const product = products.find((p) => p._id === item._id);
              if (!product) return null;

              return (
                <div
                  key={index}
                  className="py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4"
                >
                  <div className="flex items-start gap-6">
                    <img
                      className="w-16 sm:w-20 object-cover rounded-lg"
                      src={product.image[0]}
                      alt={product.name}
                    />
                    <div>
                      <p className="text-xs sm:text-lg font-medium">{product.name}</p>
                      <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold">
                    {currency}
                    {(product.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    onClick={() => updateQuantity(item._id, 0)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <img src={assets.bin_icon} alt="Remove" className="w-6 h-6" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Checkout Summary */}
          <div className="max-w-md ml-auto border p-4 rounded-lg shadow-md text-sm text-gray-800 bg-gray-50">
            <div className="flex justify-between mb-2">
              <span>Subtotal</span>
              <span>{currency}{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span>Delivery Fee</span>
              <span>{currency}{delivery_fee.toFixed(2)}</span>
            </div>
            <div className="border-t my-2"></div>
            <div className="flex justify-between font-bold text-base">
              <span>Total</span>
              <span>{currency}{(subtotal + delivery_fee).toFixed(2)}</span>
            </div>

            <button
              onClick={handleCheckout}
              className="mt-4 w-full bg-black text-white py-2 px-4 rounded hover:bg-gray-800 transition"
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
