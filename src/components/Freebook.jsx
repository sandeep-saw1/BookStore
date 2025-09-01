import React from "react";
import Slider from "react-slick";
import list from "../../public/list.json";

// ⚡ Import slick CSS once in App.jsx or index.css
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

const Freebook = () => {
  const filterData = list.filter((data) => data.Category === "Free");

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    responsive: [
      {
        breakpoint: 1280, // large desktop
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 1024, // tablet
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 768, // mobile
        settings: {
          slidesToShow: 1,   // ✅ single card on mobile
          dots: true,
          arrows: false,
          centerMode: true,     // ✅ keeps card centered
          centerPadding: "20px" // ✅ spacing on sides
        },
      },
    ],
  };

  return (
    <div className="px-4 sm:px-6 md:px-10 lg:px-20 py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-4 text-center">
        Free Offered Books
      </h1>
      <p className="text-gray-600 mb-8 text-center max-w-2xl mx-auto">
        Discover a variety of free books to read and enjoy. Enhance your
        knowledge and imagination without spending a penny!
      </p>

      {/* ✅ Slick Slider */}
      <Slider {...settings}>
        {filterData.map((item) => (
          <div key={item.id} className="px-2 sm:px-3">
            <div
              className="bg-white rounded-xl shadow-md 
              hover:shadow-2xl hover:-translate-y-2 
              transition-all duration-300 ease-in-out 
              p-3 sm:p-4 h-full flex flex-col max-w-sm mx-auto"
            >
              {/* Book Cover */}
              <img
                src={item.Image}
                alt={item.Title}
                className="w-full h-44 sm:h-56 md:h-64 lg:h-72 object-cover rounded-lg"
              />

              {/* Title + Free/Paid Tag */}
              <div className="flex items-center justify-between mt-3">
                <h3 className="text-sm sm:text-lg font-semibold truncate">
                  {item.Title}
                </h3>
                <span
                  className={`text-xs sm:text-sm px-2 py-1 rounded-full cursor-pointer ${
                    item.Category === "Free"
                      ? "bg-pink-500 text-white"
                      : "bg-green-500 text-white"
                  }`}
                >
                  {item.Category}
                </span>
              </div>

              {/* Book Description */}
              <p className="text-gray-600 text-xs sm:text-sm mt-2 line-clamp-2">
                {item.description ||
                  "A must-read book to expand your knowledge and imagination."}
              </p>

              {/* Price + Get Button */}
              <div className="flex items-center justify-between mt-4">
                <span className="text-gray-800 font-bold text-sm sm:text-base">
                  {item.Price === "00" || item.Category === "Free"
                    ? "Free"
                    : `$${item.Price}`}
                </span>
                <button className="cursor-pointer px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm bg-gray-800 text-white rounded-lg hover:bg-blue-500 transition">
                  Get Book
                </button>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Freebook;
