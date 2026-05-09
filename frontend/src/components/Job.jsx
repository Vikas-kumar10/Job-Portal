import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Job = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div className="p-5 rounded-xl shadow-md bg-white border border-gray-100 hover:shadow-lg transition">

      {/* Top Section */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">2 days ago</p>

        <button className="p-2 border border-gray-200 rounded-full hover:bg-gray-100 transition cursor-pointer">
          🔖
        </button>
      </div>

      {/* Company Info */}
      <div className="flex items-center gap-3 my-3">
        <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden">
          <img
            src={job?.company?.logo }
            alt="company"
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <h1 className="font-medium text-lg text-gray-800">
            {job?.company?.name || "v"}
          </h1>
          <p className="text-sm text-gray-500">
            {job?.location || "India"}
          </p>
        </div>
      </div>

      {/* Job Info */}
      <div>
        <h1 className="font-bold text-lg my-2 text-gray-900">
          {job?.title}
        </h1>
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
          {job?.description}
        </p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-2 mt-4">
        <span className="px-3 py-1 text-xs font-semibold text-blue-700 bg-blue-50 rounded-full">
          {job?.position} Position
        </span>

        <span className="px-3 py-1 text-xs font-semibold text-[#F83002] bg-red-50 rounded-full">
          {job?.jobType}
        </span>

        <span className="px-3 py-1 text-xs font-semibold text-[#7209b7] bg-purple-50 rounded-full">
          {job?.salary} LPA
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4 mt-5">
        <button
          onClick={() => navigate(`/description/${job?._id}`)}
          className="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-100 transition cursor-pointer"
        >
          Details
        </button>

        <button className="px-4 py-2 bg-[#7209b7] text-white text-sm rounded-md hover:bg-[#5a0aa3] transition cursor-pointer">
          Save For Later
        </button>
      </div>

    </div>
  );
};

export default Job;