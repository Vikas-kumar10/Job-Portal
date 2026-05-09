import React, { useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";

const UpdateProfileDialog = ({ open, setOpen }) => {
  const { user } = useSelector((store) => store.auth);

  const [input, setInput] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
    bio: user?.profile?.bio || "",
    skills: user?.profile?.skills?.join(", ") || "",
    file: null,
  });

  // handle input change
  const changeEventHandle = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  // handle file change
  const fileChangeHandler = (e) => {
    setInput({ ...input, file: e.target.files[0] });
  };

  // submit handler
  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("fullName", input.fullName);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("bio", input.bio);

    // convert skills string → array
    input.skills.split(",").forEach((skill) => {
      formData.append("skills", skill.trim());
    });

    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      const res = await axios.post(
        "http://localhost:3000/api/user/profile/update",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      console.log(res.data);
      setOpen(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300
        ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}
    >
      {/* Overlay */}
      <div
        onClick={() => setOpen(false)}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />

      {/* Modal */}
      <div
        className={`relative w-full max-w-md bg-white rounded-2xl shadow-xl transform transition-all duration-300
          ${open ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
      >
        {/* Close */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 cursor-pointer"
        >
          ✕
        </button>

        {/* Header */}
        <div className="p-5 border-b">
          <h2 className="text-lg font-semibold">Update Profile</h2>
        </div>

        {/* Form */}
        <form onSubmit={submitHandler}>
          <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto">

            <input
              className="w-full px-3 py-2 border rounded-lg"
              name="fullName"
              value={input.fullName}
              onChange={changeEventHandle}
              placeholder="Full Name"
            />

            <input
              className="w-full px-3 py-2 border rounded-lg"
              name="email"
              value={input.email}
              onChange={changeEventHandle}
              placeholder="Email"
            />

            <input
              className="w-full px-3 py-2 border rounded-lg"
              name="phoneNumber"
              value={input.phoneNumber}
              onChange={changeEventHandle}
              placeholder="Phone"
            />

            <input
              className="w-full px-3 py-2 border rounded-lg"
              name="bio"
              value={input.bio}
              onChange={changeEventHandle}
              placeholder="Bio"
            />

            <input
              className="w-full px-3 py-2 border rounded-lg"
              name="skills"
              value={input.skills}
              onChange={changeEventHandle}
              placeholder="Skills (comma separated)"
            />

            {/* File Upload */}
            <label className="flex items-center justify-between border border-dashed rounded-lg px-3 py-2 cursor-pointer hover:bg-gray-50">
              <span className="text-sm text-gray-500">
                {input.file ? input.file.name : "Upload Resume"}
              </span>
              <input
                type="file"
                name="file"
                onChange={fileChangeHandler}
                className="hidden"
                accept="application/pdf"
              />
            </label>

          </div>

          {/* Footer */}
          <div className="p-4 border-t">
            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-[#6A38C2] text-white hover:bg-[#5b30a6] transition"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateProfileDialog;