import React, { useRef } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "./redux/jobSlice";

const category = [
  "Frontend Developer",
  "Backend Developer",
  "Data Science",
  "Graphic Designer",
  "FullStack Developer",
  "DevOps Engineer",
  "UI/UX Designer",
];

const CategoryCarousel = () => {
  const scrollRef = useRef(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -250 : 250,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto my-20 px-6 relative">

      {/* Left Arrow */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white border border-gray-200 shadow-md p-3 rounded-full hover:bg-gray-100 transition"
      >
        ‹
      </button>

      {/* Right Arrow */}
      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white border border-gray-200 shadow-md p-3 rounded-full hover:bg-gray-100 transition"
      >
        ›
      </button>

      {/* Gradient Left */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-20  from-white to-transparent z-10"></div>

      {/* Gradient Right */}
      <div className="pointer-events-none absolute right-0 top-0 h-full w-20  from-white to-transparent z-10"></div>

      {/* Slider */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-hidden px-10 scroll-smooth"
      >
        {category.map((cat, index) => (
          <div key={index} className="shrink-0">
            <button
              onClick={() => searchJobHandler(cat)}
              className="whitespace-nowrap px-6 py-3 bg-white border border-gray-200 rounded-full shadow-sm text-gray-700 font-medium hover:bg-[#6A38C2] hover:text-white hover:shadow-md transition-all duration-300"
            >
              {cat}
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};

export default CategoryCarousel;