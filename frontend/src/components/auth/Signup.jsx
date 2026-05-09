import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import Navbar from "../shared/Navbar";
import axios from "axios";

function Signup() {
  const [input, setInput] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "",
    file: null,
  });

  const fileRef = useRef();

  const changeEventHandle = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const changeFileHandle = (e) => {
    setInput({
      ...input,
      file: e.target.files?.[0] || null,
    });
  };

  const submitHandler = async (e) => {
  e.preventDefault();

  try {
    const formData = new FormData();
    formData.append("fullName", input.fullName);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("password", input.password);
    formData.append("role", input.role);
    formData.append("file", input.file);

    const res = await axios.post(
      "http://localhost:3000/api/user/registration", // change to your backend URL
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    console.log(res.data);

    // reset form
    setInput({
      fullName: "",
      email: "",
      phoneNumber: "",
      password: "",
      role: "",
      file: null,
    });

    // clear file input
    if (fileRef.current) {
      fileRef.current.value = "";
    }

    alert("Signup successful ✅");

  } catch (error) {
    console.error(error);
    alert(error?.response?.data?.message || "Something went wrong ❌");
  }
};
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f')",
      }}
    >
      <div className="min-h-screen bg-black/40">
        <Navbar />

        <div className="flex items-center justify-center px-4">
          
          <form
            onSubmit={submitHandler}
            className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-lg shadow-lg border border-gray-200 p-6 my-10"
          >
            <h1 className="text-2xl font-bold mb-6 text-center">
              Sign Up
            </h1>

            {/* Full Name */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={input.fullName}
                onChange={changeEventHandle}
                placeholder="patel"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#6A38C2]"
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={input.email}
                onChange={changeEventHandle}
                placeholder="patel@gmail.com"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#6A38C2]"
              />
            </div>

            {/* Phone */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Phone Number
              </label>
              <input
                type="text"
                name="phoneNumber"
                value={input.phoneNumber}
                onChange={changeEventHandle}
                placeholder="8080808080"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#6A38C2]"
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={input.password}
                onChange={changeEventHandle}
                placeholder="********"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#6A38C2]"
              />
            </div>

            {/* Role */}
            <div className="mb-4">
              <p className="text-sm font-medium mb-2">Role</p>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value="student"
                    checked={input.role === "student"}
                    onChange={changeEventHandle}
                  />
                  Student
                </label>

                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value="recruiter"
                    checked={input.role === "recruiter"}
                    onChange={changeEventHandle}
                  />
                  Recruiter
                </label>
              </div>
            </div>

            {/* File */}
            <div className="mb-5">
              <label className="block text-sm font-medium mb-1">
                Profile Image
              </label>
              <input
                type="file"
                 ref={fileRef}
                onChange={changeFileHandle}
                className="w-full text-sm file:mr-3 file:px-3 file:py-1 file:border file:rounded file:bg-gray-100"
              />
            </div>

            <button className="w-full bg-[#6A38C2] text-white py-2 rounded-md hover:bg-[#5b30a6]">
              Signup
            </button>

            <p className="text-sm text-center mt-4">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600">
                Login
              </Link>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;