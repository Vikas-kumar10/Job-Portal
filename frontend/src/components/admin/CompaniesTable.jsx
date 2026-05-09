import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CompaniesTable = () => {
  const navigate = useNavigate();
  const { companies } = useSelector((store) => store.company);

  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState(null); // ✅ for dropdown

  const filteredCompanies = companies.filter((company) =>
    company?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-x-auto p-4">
      
      {/* Filter Input */}
      <input
        type="text"
        placeholder="Filter by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 px-3 py-2 border rounded-lg w-64"
      />

      <table className="min-w-full text-sm text-left">
        
        <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
          <tr>
            <th className="px-4 py-3">Logo</th>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3 text-right">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {
            filteredCompanies.length <= 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-500">
                  No matching company found
                </td>
              </tr>
            ) : (
              filteredCompanies.map((company) => (
                <tr key={company._id} className="hover:bg-gray-50 transition">
                  
                  {/* Logo */}
                  <td className="px-4 py-3">
                    <img
                      src={company?.logo || "https://via.placeholder.com/40"}
                      alt="logo"
                      className="w-10 h-10 rounded-full object-cover border"
                    />
                  </td>

                  {/* Name */}
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {company?.name}
                  </td>

                  {/* Date */}
                  <td className="px-4 py-3 text-gray-600">
                    {company?.createdAt?.split("T")[0]}
                  </td>

                  {/* Action */}
                  <td className="px-4 py-3 text-right relative">
                    
                    <button
                      onClick={() =>
                        setOpenId(openId === company._id ? null : company._id)
                      }
                      className="text-gray-500 hover:text-black text-lg cursor-pointer"
                    >
                      ⋮
                    </button>

                    {openId === company._id && (
                      <div className="absolute right-4 mt-2 w-28 bg-white border border-gray-200 rounded-md shadow-md z-50">
                        <button
                          onClick={() =>
                            navigate(`/admin/companies/${company._id}`)
                          }
                          className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
                        >
                          ✏️ Edit
                        </button>
                      </div>
                    )}

                  </td>

                </tr>
              ))
            )
          }
        </tbody>

      </table>
    </div>
  );
};

export default CompaniesTable;