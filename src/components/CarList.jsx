import React, { useState } from "react";
import carsData from "../data/cars.json"; 

function CarList() {
  const [filterBrand, setFilterBrand] = useState("");
  const [filterMaxPrice, setFilterMaxPrice] = useState("");
  const [selectedCar, setSelectedCar] = useState(null); // Car selected for modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  const brands = [...new Set(carsData.map((car) => car.brand))];

  const filteredCars = carsData.filter((car) => {
    const brandMatch = filterBrand ? car.brand === filterBrand : true;
    const priceMatch = filterMaxPrice ? car.price <= parseInt(filterMaxPrice) : true;
    return brandMatch && priceMatch;
  });

  const openModal = (car) => {
    setSelectedCar(car);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedCar(null);
    setIsModalOpen(false);
  };

  return (
    <div className="p-4 sm:p-6 md:p-10 bg-gray-50 min-h-screen">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-blue-700 mb-8">
        Available Cars
      </h2>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
        <select
          className="border rounded px-3 py-2"
          value={filterBrand}
          onChange={(e) => setFilterBrand(e.target.value)}
        >
          <option value="">All Brands</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>{brand}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Max Price"
          className="border rounded px-3 py-2"
          value={filterMaxPrice}
          onChange={(e) => setFilterMaxPrice(e.target.value)}
        />

        <button
          className="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800"
          onClick={() => { setFilterBrand(""); setFilterMaxPrice(""); }}
        >
          Reset
        </button>
      </div>

      {/* Car Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {filteredCars.length ? (
          filteredCars.map((car) => (
            <div
              key={car.id}
              className="border rounded-2xl shadow-md bg-white hover:shadow-2xl transition-transform transform hover:scale-105 p-4 flex flex-col"
            >
              <img
                src={car.image}
                alt={car.model}
                className="w-full h-48 sm:h-56 object-cover rounded-xl mb-4"
              />
              <div className="flex flex-col flex-grow">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800">{car.model}</h3>
                <p className="text-gray-500">{car.brand}</p>
                <p className="text-blue-600 font-bold text-lg sm:text-xl mt-auto">₹{car.price}/day</p>
                <button
                  className="bg-green-700 text-white font-semibold px-5 py-2 rounded-lg mt-3 hover:bg-green-800 transition"
                  onClick={() => openModal(car)}
                >
                Book your car
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">No cars match your filter.</p>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && selectedCar && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 relative">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl font-bold"
              onClick={closeModal}
            >
              &times;
            </button>
            <img
              src={selectedCar.image}
              alt={selectedCar.model}
              className="w-full h-48 object-cover rounded-xl mb-4"
            />
            <h2 className="text-2xl font-bold mb-2">{selectedCar.model}</h2>
            <p className="text-gray-600 mb-1"><strong>Brand:</strong> {selectedCar.brand}</p>
            <p className="text-gray-600 mb-1"><strong>Price per day:</strong> ₹{selectedCar.price}</p>
            <p className="text-gray-600 mb-4"><strong>Car ID:</strong> {selectedCar.id}</p>
            <button
              className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition"
              onClick={() => {
                alert(`Booking Confirmed for ${selectedCar.model}!`);
                closeModal();
              }}
            >
              Confirm Booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CarList;
