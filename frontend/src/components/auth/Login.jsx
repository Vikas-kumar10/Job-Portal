import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../shared/Navbar";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "../redux/authSlice";
import { Loader2 } from "lucide-react";

function Login() {
  const { loading, user } = useSelector((store) => store.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  });

  const changeEventHandle = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    // validation
    if (!input.email || !input.password || !input.role) {
      alert("Please fill all fields ❌");
      return;
    }

    try {
      dispatch(setLoading(true));
      const res = await axios.post(
        "http://localhost:3000/api/user/login", // 🔁 change if needed
        {
          email: input.email,
          password: input.password,
          role: input.role,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true, // if using cookies
        },
      );

      console.log("Response:", res.data);

      // reset form
      setInput({
        email: "",
        password: "",
        role: "",
      });

      alert("Login successful 🎉");

      // ✅ redirect to home page
      if(res.data.success){
      dispatch(setUser(res.data.user));
      navigate("/");
      }
    } catch (error) {
      console.error(error);
      alert(error?.response?.data?.message || "Login failed ❌");
    } finally {
      dispatch(setLoading(false));
    }
  };

useEffect(() => {
  if (user !== null) {
    navigate("/");
  }
}, [user]);

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d')",
      }}
    >
      {/* Overlay */}
      <div className="min-h-screen bg-black/50">
        <Navbar />

        <div className="flex items-center justify-center px-4">
          <form
            onSubmit={submitHandler}
            className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-lg shadow-lg border border-red-400 p-6 my-10"
          >
            <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>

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

            {/* Password */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Password</label>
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
            <div className="mb-5 flex gap-4">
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

            {/* Button */}
            {loading ? (
  <button
    disabled
    className="w-full my-4 flex items-center justify-center gap-2 bg-gray-400 text-white py-2 rounded cursor-not-allowed"
  >
    <Loader2 className="h-4 w-4 animate-spin" />
    Please wait...
  </button>
) : (
  <button
    type="submit"
    className="w-full my-4 bg-[#6A38C2] text-white py-2 rounded hover:bg-[#5b30a6] transition"
  >
    Login
  </button>
)}

            {/* Footer */}
            <p className="text-sm text-center mt-4">
              Don’t have an account?{" "}
              <Link to="/signup" className="text-blue-600 hover:underline">
                Signup
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
