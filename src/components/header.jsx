import React from "react";
import logo from "../assets/logo.png"; // your logo file

export default function Header() {
  return (
    <header className="bg-blue-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo and Title */}
        <div className="flex items-center gap-3">
          <img src={logo} alt="KU Logo" className="w-10 h-10 object-contain" />
          <span className="text-xl font-bold">Kathmandu University LMS</span>
        </div>

        {/* Navigation */}
        <nav className="flex gap-6">
          <button className="hover:underline">Home</button>
          <button className="hover:underline">About</button>
          <button className="hover:underline">Contact Us</button>
        </nav>
      </div>
    </header>
  );
}
