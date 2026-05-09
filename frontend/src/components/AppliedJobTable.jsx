import React from "react";
import { useSelector } from "react-redux";

const AppliedJobTable = () => {
  const { allAppliedJob } = useSelector((store) => store.job);

  return (
    <div className="max-w-4xl mx-auto mt-5">

      <p className="text-sm text-gray-500 mb-3">
        A list of your applied jobs
      </p>

      <div className="overflow-x-auto border border-gray-200 rounded-lg">

        <table className="min-w-full text-sm text-left">

          {/* Table Head */}
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Job Role</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3 text-right">Status</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {allAppliedJob?.length <= 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="px-4 py-5 text-center text-gray-500"
                >
                  You have not applied any job
                </td>
              </tr>
            ) : (
              allAppliedJob.map((applied) => (
                <tr key={applied?._id} className="border-t">
                  <td className="px-4 py-3">
                    {applied?.createdAt?.split("T")[0]}
                  </td>

                  <td className="px-4 py-3">
                    {applied?.job?.title}
                  </td>

                  <td className="px-4 py-3">
                    {applied?.job?.company?.name}
                  </td>

                  <td className="px-4 py-3 text-right">
                    <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700">
                      {applied?.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>

        </table>

      </div>

    </div>
  );
};

export default AppliedJobTable;