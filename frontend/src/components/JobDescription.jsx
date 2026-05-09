import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setSingleJob } from "./redux/jobSlice";

function JobDescription() {
  const { id } = useParams(); // ✅ FIXED
  const jobId = id; // ✅ FIXED
  const dispatch = useDispatch();

  const { user } = useSelector((store) => store.auth);
  const { singleJob } = useSelector((store) => store.job);

  const isInitialApplied =
    singleJob?.applications?.some((app) => app.applicant === user?._id) ||
    false;

  const [isApplied, setIsApplied] = useState(false);

  const applyJobhandler = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/api/application/apply/${jobId}`,
        { withCredentials: true },
      );

      if (res.data.success) {
        setIsApplied(true);

        const updateSingleJob = {
          ...singleJob,
          applications: [
            ...(singleJob?.applications || []),
            { applicant: user?._id },
          ],
        };

        dispatch(setSingleJob(updateSingleJob));
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/api/job/getjob/${jobId}`,
          { withCredentials: true },
        );

        if (res.data.success) {
          dispatch(setSingleJob(res.data.job));

          setIsApplied(
            res.data.job.applications?.some(
              (app) => app.applicant === user?._id,
            ),
          );
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchJob();
  }, [jobId, dispatch, user?._id]);

  return (
    <div className="max-w-6xl mx-auto my-12 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {singleJob?.title}
            </h1>

            <p className="text-gray-500 mt-1">
              {singleJob?.company?.name} • {singleJob?.location}
            </p>

            <div className="flex flex-wrap gap-3 mt-4">
              <span className="px-4 py-1 text-sm bg-blue-50 text-blue-700 rounded-full">
                {singleJob?.position} Positions
              </span>

              <span className="px-4 py-1 text-sm bg-orange-50 text-[#F83002] rounded-full">
                {singleJob?.jobType}
              </span>

              <span className="px-4 py-1 text-sm bg-purple-50 text-[#7209b7] rounded-full">
                {singleJob?.salary} LPA
              </span>
            </div>
          </div>

          <button
            onClick={isApplied ? () => {} : applyJobhandler}
            className={`px-6 py-3 rounded-xl font-medium shadow-md transition 
    ${
      isApplied
        ? "bg-blue-400 text-white cursor-not-allowed"
        : "border border-red-500 text-black cursor-pointer hover:scale-105"
    }`}
          >
            {isApplied ? "Already Applied" : "Apply Now"}
          </button>
        </div>

        <div className="my-8 border-t"></div>

        <div className="grid md:grid-cols-2 gap-6 text-gray-800">
          <div>
            <p className="text-sm text-gray-500">Role</p>
            <p className="font-semibold">{singleJob?.title}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Location</p>
            <p className="font-semibold">{singleJob?.location}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Experience</p>
            <p className="font-semibold">{singleJob?.experience} Years</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Salary</p>
            <p className="font-semibold">{singleJob?.salary} LPA</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Applicants</p>
            <p className="font-semibold">{singleJob?.applications?.length}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Posted</p>
            <p className="font-semibold">
              {singleJob?.createdAt?.split("T")[0]}
            </p>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-2">Job Description</h2>

          <p className="text-gray-600 leading-relaxed">
            {singleJob?.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default JobDescription;
