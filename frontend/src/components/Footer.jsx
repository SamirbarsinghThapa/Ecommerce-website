import React from 'react';
import { assets } from '../assets/assets';
import { FaInstagram, FaFacebookF, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-100 px-6 py-14 mt-40 text-sm text-gray-700">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
        {/* Brand & Description */}
        <div>
          <img src={assets.logo} className="mb-4 w-32" alt="Infinity Logo" />
          <p className="text-gray-600 mb-4">
            For more amazing products, deals, and updates —
            follow us on our socials!
          </p>
          <div className="flex gap-4 text-xl text-gray-600">
            <a href="#" className="hover:text-black"><FaInstagram /></a>
            <a href="#" className="hover:text-black"><FaFacebookF /></a>
            <a href="#" className="hover:text-black"><FaTwitter /></a>
            <a href="#" className="hover:text-black"><FaLinkedin /></a>
          </div>
        </div>

        {/* Shop Links */}
        <div>
          <p className="text-lg font-medium mb-4">Shop</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li className="hover:text-black cursor-pointer">Home</li>
            <li className="hover:text-black cursor-pointer">About Us</li>
            <li className="hover:text-black cursor-pointer">Delivery</li>
            <li className="hover:text-black cursor-pointer">Privacy</li>
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <p className="text-lg font-medium mb-4">Support</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li className="hover:text-black cursor-pointer">Contact</li>
            <li className="hover:text-black cursor-pointer">Return Policy</li>
            <li className="hover:text-black cursor-pointer">Track Order</li>
            <li className="hover:text-black cursor-pointer">FAQs</li>
          </ul>
        </div>

        {/* Newsletter (optional feature) */}
        <div>
          <p className="text-lg font-medium mb-4">Stay Updated!!!</p>
          </div>

      </div>

      <hr className="my-10 border-gray-300" />
      
      <p className="text-center text-gray-500 text-xs">
        © {new Date().getFullYear()} Infinity. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
