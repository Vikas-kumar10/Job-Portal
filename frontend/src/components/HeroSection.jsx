import React, { useState } from "react";
import { Search } from "lucide-react";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "./redux/jobSlice";
import { useNavigate } from "react-router-dom";

const HeroSection=()=> {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const searchJobHandler =()=>{
     dispatch(setSearchedQuery(query));
     navigate("/browse");

  }


  return (
    <div className="text-center">
      <div className="flex flex-col gap-5 my-10">
        
        <span className="mx-auto px-4 py-2 rounded-full bg-gray-100 text-[#F83002] font-medium">
          No. 1 Job Hunt Website
        </span>

        <h1 className="text-5xl font-bold leading-tight">
          Search, Apply & <br />
          Get Your{" "}
          <span className="text-[#6A38C2]">Dream Jobs</span>
        </h1>

        <p className="text-gray-600 max-w-xl mx-auto">
  Discover opportunities that match your skills and ambitions. Explore thousands of job listings and take the next step toward building a successful career.
</p>

        <div className="flex w-[40%] shadow-lg border border-gray-200 pl-4 pr-2 py-2 rounded-full items-center gap-4 mx-auto">
          
          <input
            type="text"
            onChange={(e)=> setQuery(e.target.value)}
            placeholder="Find your dream jobs"
            className="outline-none border-none w-full bg-transparent"
          />

          <button onClick={searchJobHandler} className="rounded-full bg-[#6A38C2] p-3 text-white hover:bg-[#5b30a6] transition">
            <Search className="h-5 w-5" />
          </button>

        </div>

      </div>
    </div>
  );
}

export default HeroSection;