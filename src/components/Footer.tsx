import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="fixed bottom-0 w-full py-3 bg-blue-500 text-black-200 backdrop-blur-sm border-t border-gray-200">
      <div className="container mx-auto px-4 text-center text-sm">
        <p className="font-bold">
          © {currentYear} Created by Vishwa Bharathi V, Mr. Mohan Raj, and Dr. A. Kanimozhi || MSEC-IT
        </p>
      </div>
    </footer>
  );
}
