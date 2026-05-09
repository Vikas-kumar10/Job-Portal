import React from 'react';
import { useNavigate } from 'react-router-dom';

const LatestJobCards = ({ job }) => {
  const navigate = useNavigate();
  return (
    <div onClick={()=> navigate(`//description/${job._id}`)} className="p-5 rounded-xl shadow-md bg-white border border-gray-100 hover:shadow-lg transition cursor-pointer">

      {/* Company */}
      <div>
        <h1 className="font-medium text-lg text-gray-800">
          {job?.company?.name || "Ziptech"}
        </h1>
        <p className="text-sm text-gray-500">
          {job?.location || "India"}
        </p>
      </div>

      {/* Job Info */}
      <div>
        <h1 className="font-bold text-lg my-2 text-gray-900">
          {job?.title || "Job Title"}
        </h1>
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
          {job?.description || "Short job description goes here."}
        </p>
      </div>

      {/* Tags */}
      <div className="flex items-center flex-wrap gap-2 mt-4">

        <span className="px-3 py-1 text-xs font-semibold text-blue-700 bg-blue-50 rounded-full">
          {job?.position || 0} Positions
        </span>

        <span className="px-3 py-1 text-xs font-semibold text-[#F83002] bg-red-50 rounded-full">
          {job?.jobType || "N/A"}
        </span>

        <span className="px-3 py-1 text-xs font-semibold text-[#7209b7] bg-purple-50 rounded-full">
          {job?.salary || 0} LPA
        </span>

      </div>

    </div>
  );
};

export default LatestJobCards;