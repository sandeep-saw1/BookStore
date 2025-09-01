import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import bannerImg from "../images/banner.jpg";

const Banner = () => {
  return (
    <div className="bg-[#EFFAFC] h-[calc(100vh-70px)] w-full flex flex-col md:flex-row">
      {/* Left section */}
      <div className="h-1/2 md:h-full w-full md:w-1/2 flex flex-col justify-center items-start p-6 md:p-12">
        <h2
          className="text-2xl md:text-4xl font-bold mb-4"
          style={{ marginTop: "4vw" }}
        >
          Hello, welcome! Learn something new every day!!!
        </h2>
        <p className="mb-4 text-sm md:text-base">
          Discover thousands of books, from timeless classics to modern
          bestsellers. Unlock the power of reading and grow your knowledge.
        </p>

        {/* Email input with icon */}
        <div className="flex items-center gap-2 mb-4 border rounded px-2 py-1 bg-white">
          <input
            type="text"
            placeholder="Enter your email"
            className="p-2 outline-none w-full"
          />
          <FontAwesomeIcon icon={faEnvelope} className="text-gray-600" />
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Subscribe
        </button>

        <h2 className="mt-6 text-lg md:text-xl">
          Start your reading journey today with <b>BookStore</b> 📚
        </h2>
      </div>

      {/* Right section */}
      <div className="h-1/2 md:h-full w-full md:w-1/2 flex justify-center items-center p-4">
        <img
          src={bannerImg}
          alt="Banner"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default Banner;
