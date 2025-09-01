import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import list from "../../public/list.json";
import { Link } from "react-router-dom";

// Card Component
const Card = ({ item }) => {
  return (
    <div
      className="
        bg-white rounded-2xl shadow-md overflow-hidden 
        transition duration-300
        md:hover:shadow-xl md:hover:scale-105
      "
    >
      {/* Book Image */}
      <img
        src={item.Image}
        alt={item.Title}
        className="w-full h-48 object-cover"
      />

      {/* Content */}
      <div className="p-4">
        {/* Title + Badge */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">{item.Title}</h2>
          <span
            className={`px-2 py-1 text-xs rounded-full font-medium ${
              item.Category === "Free"
                ? "bg-green-100 text-green-600"
                : "bg-pink-100 text-pink-600"
            }`}
          >
            {item.Category}
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mt-2">
          {item.name ||
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit"}
        </p>

        {/* Price + Button */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-gray-800 font-bold">{item.Price}</span>
          <button
            className="
              px-4 py-1 border rounded-full text-sm font-medium text-gray-700 
              cursor-pointer 
              hover:bg-blue-500 hover:text-white transition
            "
          >
            {item.Category === "Free" ? "Get now" : "Buy now"}
          </button>
        </div>
      </div>
    </div>
  );
};

const Course = () => {
  // Filter only Paid items
  const paidItems = list.filter((item) => item.Category === "Paid");

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-amber-400 to-amber-600 text-white text-center py-10 px-5">
        <h1 className="text-4xl font-bold">Welcome to Our Bookstore 📚</h1>
        <p className="mt-3 text-lg max-w-2xl mx-auto">
          Explore our premium collection of books, pens, notebooks, and more.
          Hand-picked items to elevate your learning and lifestyle. Find the
          perfect product just for you.
        </p>
        <Link to="/">
          <button
            className="mt-5 px-6 py-2 bg-white text-amber-700 font-semibold rounded shadow cursor-pointer
                       hover:bg-blue-500 hover:text-white transition duration-300"
          >
            Back to Home
          </button>
        </Link>
      </div>

      {/* Paid Items Section */}
      <div className="flex-1 py-10 px-6 md:px-16 bg-gray-50">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Premium Collection
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {paidItems.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Course;
