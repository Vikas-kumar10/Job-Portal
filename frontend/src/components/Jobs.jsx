import React, { useEffect, useState } from "react";
import Navbar from "./shared/Navbar.jsx";
import FilterCard from "./FilterCard.jsx";
import Job from "./Job.jsx";
import { useSelector } from "react-redux";

const Jobs = () => {
  const { allJobs, searchedQuery } = useSelector((store) => store.job);

  const [filterJobs, setFilterJobs] = useState(allJobs);
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    if (searchedQuery) {
      const filteredJobs = allJobs.filter((job) => {
        return (
          job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
          job.description
            .toLowerCase()
            .includes(searchedQuery.toLowerCase()) ||
          job.location
            .toLowerCase()
            .includes(searchedQuery.toLowerCase())
        );
      });

      setFilterJobs(filteredJobs);
    } else {
      setFilterJobs(allJobs);
    }
  }, [allJobs, searchedQuery]);

  return (
    <div>
      <Navbar />

      <div className="max-w-7xl mx-auto mt-5 px-4">

        {/* Filter Button */}
        <div className="mb-5">
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="bg-[#6A38C2] text-white px-4 py-2 rounded-md"
          >
            {showFilter ? "Hide Filter" : "Show Filter"}
          </button>
        </div>

        <div className="flex gap-6">

          {/* Filter Card */}
          {showFilter && (
            <div className="w-1/4">
              <FilterCard />
            </div>
          )}

          {/* Jobs Section */}
          <div className="flex-1 h-[88vh] overflow-y-auto pb-5">

            {filterJobs?.length <= 0 ? (
              <span>Job Not Found</span>
            ) : (
              <div
                className={`grid gap-4 ${
                  showFilter
                    ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                    : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                }`}
              >
                {filterJobs.map((job) => (
                  <Job key={job._id} job={job} />
                ))}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;