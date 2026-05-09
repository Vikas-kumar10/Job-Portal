import React from "react";
import Navbar from "./shared/Navbar";
import Job from "./Job";
import { useSelector } from "react-redux";

const Browse = () => {
  const { allJobs } = useSelector((store) => store.job);

  return (
    <div>
      <Navbar />

      <div className="max-w-7xl mx-auto my-10 px-4">

        {/* Heading */}
        <h1 className="font-bold text-2xl text-gray-800 my-10">
          Search Results ({allJobs?.length})
        </h1>

        {/* Jobs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          
          {allJobs?.map((job) => (
            <Job key={job._id} job={job} />
          ))}

        </div>

      </div>
    </div>
  );
};

export default Browse;