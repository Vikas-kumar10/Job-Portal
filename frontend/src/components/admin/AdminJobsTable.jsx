import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchJobByText } from "../redux/jobSlice";

const AdminJobsTable = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ✅ FIXED
  const { searchJobByText, allAdminJobs } = useSelector(
    (store) => store.job,
  );

  const [filterJobs, setFilterJobs] = useState([]);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const filteredJobs = (allAdminJobs || []).filter((job) => {
      if (!searchJobByText) return true;

      return (
        job?.title
          ?.toLowerCase()
          .includes(searchJobByText.toLowerCase()) ||
        job?.company?.name
          ?.toLowerCase()
          .includes(searchJobByText.toLowerCase())
      );
    });

    setFilterJobs(filteredJobs);
  }, [allAdminJobs, searchJobByText]);

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-visible p-4">
      
      {/* Search Input */}
      <input
        type="text"
        placeholder="Search company or job..."
        value={searchJobByText}
        onChange={(e) => dispatch(setSearchJobByText(e.target.value))}
        className="px-4 py-2 border border-gray-300 rounded-lg w-72 focus:outline-none focus:ring-2 focus:ring-[#6A38C2] mb-4"
      />

      <table className="min-w-full text-sm text-left">
        
        <caption className="caption-top text-left p-4 text-gray-600 font-medium">
          A list of your recent posted jobs
        </caption>

        {/* Header */}
        <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
          <tr>
            <th className="px-4 py-3">Company Name</th>
            <th className="px-4 py-3">Role</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3 text-right">Action</th>
          </tr>
        </thead>

        {/* Body */}
        <tbody className="divide-y">
          
          {filterJobs.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center py-6 text-gray-500">
                No jobs found
              </td>
            </tr>
          ) : (
            filterJobs.map((job) => (
              <tr key={job._id} className="hover:bg-gray-50 transition">
                
                {/* Company */}
                <td className="px-4 py-3">
                  {job?.company?.name}
                </td>

                {/* Role */}
                <td className="px-4 py-3">
                  {job?.title}
                </td>

                {/* Date */}
                <td className="px-4 py-3">
                  {job?.createdAt?.split("T")[0]}
                </td>

                {/* Actions */}
                <td className="px-4 py-3 text-right relative">
                  
                  <button
                    onClick={() =>
                      setOpenId(openId === job._id ? null : job._id)
                    }
                    className="text-lg cursor-pointer"
                  >
                    ⋮
                  </button>

                  {openId === job._id && (
                    <div className="absolute right-4 mt-2 w-32 bg-white border border-gray-200 rounded-md shadow-md z-50">
                      
                      <div
                        onClick={() =>
                          navigate(`/admin/jobs/${job._id}`)
                        }
                        className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                      >
                        ✏️ Edit
                      </div>

                      <div
                        onClick={() =>
                          navigate(`/admin/jobs/${job._id}/applicants`)
                        }
                        className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                      >
                        👁 Applicants
                      </div>

                    </div>
                  )}
                </td>

              </tr>
            ))
          )}

        </tbody>

      </table>
    </div>
  );
};

export default AdminJobsTable;