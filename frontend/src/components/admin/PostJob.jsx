import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";

const PostJob = () => {
  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    jobType: "",
    experience: "",
    position: 0,
    companyId: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { companies } = useSelector((store) => store.company);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const selectChangeHandler = (e) => {
    const selectedCompany = companies.find(
      (company) => company._id === e.target.value
    );
    setInput({ ...input, companyId: selectedCompany?._id });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:3000/api/job/post",
        input,
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        alert(res.data.message);
        navigate("/admin/job");
      }
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />

      <div className="flex items-center justify-center w-full my-5">
        <form
          onSubmit={submitHandler}
          className="p-8 max-w-4xl border border-gray-200 shadow-lg rounded-md w-full"
        >
          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-medium">Title</label>
              <input
                type="text"
                name="title"
                value={input.title}
                onChange={changeEventHandler}
                className="w-full px-3 py-2 border rounded-md my-1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Description</label>
              <input
                type="text"
                name="description"
                value={input.description}
                onChange={changeEventHandler}
                className="w-full px-3 py-2 border rounded-md my-1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Requirements</label>
              <input
                type="text"
                name="requirements"
                value={input.requirements}
                onChange={changeEventHandler}
                className="w-full px-3 py-2 border rounded-md my-1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Salary</label>
              <input
                type="text"
                name="salary"
                value={input.salary}
                onChange={changeEventHandler}
                className="w-full px-3 py-2 border rounded-md my-1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Location</label>
              <input
                type="text"
                name="location"
                value={input.location}
                onChange={changeEventHandler}
                className="w-full px-3 py-2 border rounded-md my-1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Job Type</label>
              <input
                type="text"
                name="jobType"
                value={input.jobType}
                onChange={changeEventHandler}
                className="w-full px-3 py-2 border rounded-md my-1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Experience</label>
              <input
                type="text"
                name="experience"
                value={input.experience}
                onChange={changeEventHandler}
                className="w-full px-3 py-2 border rounded-md my-1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Position</label>
              <input
                type="text"
                name="position"
                value={input.position}
                onChange={changeEventHandler}
                className="w-full px-3 py-2 border rounded-md my-1"
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">
                Select Company
              </label>
              <select
                onChange={selectChangeHandler}
                className="w-full px-3 py-2 border rounded-md"
              >
                <option value="">Select a Company</option>
                {companies.map((company) => (
                  <option key={company._id} value={company._id}>
                    {company.name}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <button
            type="submit"
            className="w-full my-4 bg-[#6A38C2] text-white py-2 rounded-md"
          >
            {loading ? "Posting..." : "Post New Job"}
          </button>

          {companies.length === 0 && (
            <p className="text-xs text-red-600 font-bold text-center my-3">
              *Please register a company first
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default PostJob;