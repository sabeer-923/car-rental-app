import React from "react";

function Footer() {
  return (
    <footer className="bg-blue-600 text-white py-8 mt-10">
      <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      
        <div>
          <h2 className="text-2xl font-bold mb-3">Car Rental</h2>
          <p className="text-gray-200">
            Drive your dream car today! Affordable, reliable, and available anytime.
          </p>
        </div>

       
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-gray-300">Home</a></li>
            <li><a href="/cars" className="hover:text-gray-300">Cars</a></li>
            <li><a href="/filter" className="hover:text-gray-300">Filter</a></li>
            <li><a href="/apply" className="hover:text-gray-300">Booking</a></li>
          </ul>
        </div>

       
        <div>
          <h3 className="text-xl font-semibold mb-3">Support</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-gray-300">Help Center</a></li>
            <li><a href="#" className="hover:text-gray-300">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-gray-300">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

     
      <div className="border-t border-blue-400 mt-8 pt-4 text-center text-gray-200 text-sm">
        © {new Date().getFullYear()} Car Rental. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
