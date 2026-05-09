import React from "react";
import { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import AdminJobsTable from "./AdminJobsTable";
import useGetAllAdminJobs from "../../hooks/useGetAllAdminJobs";
import { setSearchJobByText } from "../../components/redux/jobSlice";

const AdminJobs = () => {
  useGetAllAdminJobs();
  const [input, setInput] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    // dispatch(setSearchJobByText(input));
  }, [input]);
  return (
    <div>
      <Navbar />

      <div className="max-w-6xl mx-auto my-10 px-4">
        <div className="flex items-center justify-between my-5">
          {/* <input
            type="text"
            placeholder="Filter by name, role"
            className="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6A38C2]"
          /> */}

          <button onClick={()=>navigate("/admin/companies/jobpost")} className="px-5 py-2 bg-[#6A38C2] text-white rounded-lg hover:bg-[#5b30a6] transition">
           + New Jobs
          </button>
        </div>

        <AdminJobsTable />
      </div>
    </div>
  );
};

export default AdminJobs;
