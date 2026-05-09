import React from "react";
import Navbar from "../shared/Navbar";
import CompaniesTable from "./CompaniesTable.jsx";
import { useNavigate } from "react-router-dom";
import useGetAllCompanies from '../../hooks/useGetAllCompanies.jsx'


function Companies() {
  useGetAllCompanies()
    const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          
          {/* Search Input */}
          {/* <div className="w-full sm:w-auto">
            <input
              className="w-full sm:w-72 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-[#6A38C2] outline-none"
              placeholder="Filter companies..."
            />
          </div> */}

          {/* Button */}
          <button  onClick={()=> navigate('/admin/companies/create')} className="w-full sm:w-auto bg-[#6A38C2] text-white px-5 py-2 rounded-md hover:bg-[#5b30a6] transition">
            + New Company
          </button>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <CompaniesTable />
        </div>

      </div>
    </div>
  );
}

export default Companies;