import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-200 py-4 text-center">
      © {new Date().getFullYear()} Kathmandu University. All rights reserved.
    </footer>
  );
}
