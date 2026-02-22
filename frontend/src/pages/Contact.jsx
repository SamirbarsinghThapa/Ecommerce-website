import React from "react";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";

const ContactUs = () => {
  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h2 className="text-3xl font-bold text-center">Contact Us</h2>

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Phone className="text-blue-600" />
          <span className="text-lg">+977 9800000000</span>
        </div>

        <div className="flex items-center gap-3">
          <Mail className="text-blue-600" />
          <span className="text-lg">support@gmail.com</span>
        </div>

        <div className="flex items-center gap-3">
          <MapPin className="text-blue-600" />
          <span className="text-lg">Kathmandu,Nepal</span>
        </div>
      </div>

      <div className="pt-6 flex gap-6 justify-center">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
          <Facebook className="w-6 h-6 text-blue-700 hover:scale-110 transition" />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
          <Twitter className="w-6 h-6 text-sky-500 hover:scale-110 transition" />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
          <Instagram className="w-6 h-6 text-pink-500 hover:scale-110 transition" />
        </a>
      </div>
    </div>
  );
};

export default ContactUs;
