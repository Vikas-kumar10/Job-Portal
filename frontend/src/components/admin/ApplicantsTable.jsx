import React from "react";
import { useSelector } from "react-redux";
import axios from "axios";


const ApplicantsTable = () => {
  const shortlistingStatus = ["Accepted", "Rejected"];

  const { applicants } = useSelector((store) => store.application);

  const statusHandler = async (status, id) => {
    console.log("called");

    try {
      axios.defaults.withCredentials = true;

      const res = await axios.post(
        `http://localhost:3000/api/application/status/${id}/update`,
        { status }
      );

      console.log(res);

      if (res.data.success) {
          console.log(res.data.success)
          
      }

    } catch (error) {
        console.log(error);
        
    }
  };

  return (
    <div className="overflow-x-auto bg-white shadow-md rounded-lg border border-gray-200 p-4">

      <h2 className="text-lg font-semibold mb-4">
        A list of your recent applied users
      </h2>

      <table className="min-w-full border-collapse">

        {/* Table Header */}
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
              Full Name
            </th>

            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
              Email
            </th>

            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
              Contact
            </th>

            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
              Resume
            </th>

            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
              Date
            </th>

            <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">
              Action
            </th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {applicants?.length <= 0 ? (
            <tr>
              <td colSpan="6" className="text-center py-5 text-gray-500">
                No Applicants Found
              </td>
            </tr>
          ) : (
            applicants.map((item) => (
              <tr
                key={item?._id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="px-4 py-3">
                  {item?.applicant?.fullName}
                </td>

                <td className="px-4 py-3">
                  {item?.applicant?.email}
                </td>

                <td className="px-4 py-3">
                  {item?.applicant?.phoneNumber}
                </td>

                <td className="px-4 py-3">
                  {item?.applicant?.profile?.resume?.[0]?.url ? (
                    <a
                      href={item?.applicant?.profile?.resume?.[0]?.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {
                        item?.applicant?.profile?.resume?.[0]
                          ?.originalName
                      }
                    </a>
                  ) : (
                    <span className="text-gray-500">NA</span>
                  )}
                </td>

                <td className="px-4 py-3">
                  {item?.createdAt?.split("T")[0]}
                </td>

                <td className="px-4 py-3 text-right">
                  <select
                    onChange={(e) =>
                      statusHandler(e.target.value, item?._id)
                    }
                    className="border border-gray-300 rounded-md px-2 py-1 text-sm"
                  >
                    <option>Action</option>

                    {shortlistingStatus.map((status, index) => (
                      <option key={index} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))
          )}
        </tbody>

      </table>
    </div>
  );
};

export default ApplicantsTable;