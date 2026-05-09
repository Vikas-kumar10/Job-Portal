import React, { useState, useEffect } from "react";
import Navbar from "../shared/Navbar";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";


const CompanySetup = () => {
  const params = useParams();
 
  const navigate = useNavigate();

  const { singleCompany } = useSelector((store) => store.company);

  const [input, setInput] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
    file: null,
  });

  const [loading, setLoading] = useState(false);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const changeFileHandler = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", input.name);
    formData.append("description", input.description);
    formData.append("website", input.website);
    formData.append("location", input.location);

    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      setLoading(true);

      const res = await axios.put(
        `http://localhost:3000/api/company/update/${params.id}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        },
      );

      if (res.data.success) {
        alert(res.data.message); // ✅ replaced toast
        navigate("/admin/companies");
      }
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong ❌"); // ✅ replaced toast
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (singleCompany) {
      setInput({
        name: singleCompany.name || "",
        description: singleCompany.description || "",
        website: singleCompany.website || "",
        location: singleCompany.location || "",
        file: null,
      });
    }
  }, [singleCompany]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-xl mx-auto px-4 py-10">
        <form
          onSubmit={submitHandler}
          className="bg-white border border-gray-200 rounded-lg shadow-sm p-6"
        >
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <button
              type="button"
              onClick={() => navigate("/admin/companies")}
              className="flex items-center gap-2 px-3 py-1 border rounded-md text-gray-600 hover:bg-gray-100"
            >
              ← Back
            </button>
            <h1 className="text-xl font-bold">Company Setup</h1>
          </div>

          {/* Form */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              value={input.name}
              onChange={changeEventHandler}
              placeholder="Company Name"
              className="w-full px-3 py-2 border rounded-md"
            />

            <input
              type="text"
              name="description"
              value={input.description}
              onChange={changeEventHandler}
              placeholder="Description"
              className="w-full px-3 py-2 border rounded-md"
            />

            <input
              type="text"
              name="website"
              value={input.website}
              onChange={changeEventHandler}
              placeholder="Website"
              className="w-full px-3 py-2 border rounded-md"
            />

            <input
              type="text"
              name="location"
              value={input.location}
              onChange={changeEventHandler}
              placeholder="Location"
              className="w-full px-3 py-2 border rounded-md"
            />

            <input
              type="file"
              onChange={changeFileHandler}
              className="w-full text-sm border border-gray-300 rounded-md 
               file:mr-4 file:px-4 file:py-2 
               file:border-0 file:bg-[#6A38C2] file:text-white 
               file:rounded-md file:cursor-pointer 
               hover:file:bg-[#5b30a6]"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-6 bg-[#6A38C2] text-white py-2 rounded-md"
          >
            {loading ? "Updating..." : "Update"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CompanySetup;
