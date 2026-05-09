import React, { useState } from 'react';
import Navbar from '../shared/Navbar';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setSingleCompany } from '../redux/companySlice';

function CompanyCreate() {
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState(""); // ✅ fix
  const dispatch = useDispatch();

  const registerNewCompany = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3000/api/company/registration", // ✅ fix URL (update if needed)
        { companyName },
        {
          headers: {
            "Content-Type": "application/json",
          },
           withCredentials: true, 
        }
      );

      if (res.data.success) {
        console.log(res.data);
        dispatch(setSingleCompany(res.data.company))
        const companyId = res?.data?.company?._id; // ✅ usually _id

        // ✅ correct navigation
        navigate(`/admin/companies/${companyId}`);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">
            Your Company Name
          </h1>
          <p className="text-gray-500 mt-2">
            What would you like to give your company name? You can change this later.
          </p>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">
            Company Name
          </label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="JobHunt, Microsoft etc."
            className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-[#6A38C2]"
          />
        </div>

        <div className="flex items-center gap-3 mt-8">
          <button
            onClick={() => navigate("/admin/companies")}
            className="px-5 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={registerNewCompany}
            className="px-5 py-2 bg-[#6A38C2] text-white rounded-md hover:bg-[#5b30a6] transition"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}

export default CompanyCreate;