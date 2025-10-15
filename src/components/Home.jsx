import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css";



function Home() {
  return (
    <div className="bg-gray-900 min-h-screen text-white flex flex-col items-center px-4 py-12 md:py-20">


      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-yellow-400 text-center">
        Welcome To The Car Rental App
      </h1>

      <p className="text-gray-300 text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl text-center leading-relaxed mb-8">
        We hope you will enjoy our website! You can search and filter any cars here for your
        travelling purpose. Let's go explore your next ride! 🚗
      </p>
      <br />
       <img
        src="mustang.jpg"
        alt="Car Banner"
        className="w-full max-w-4xl h-auto rounded-lg shadow-lg"
      />
      <br />
       <img
        src="download.jpg"
        alt="Car Banner"
        className="w-full max-w-4xl h-auto rounded-lg shadow-lg"
      />
      <div>

      </div>



    </div>

  );
}

export default Home;
