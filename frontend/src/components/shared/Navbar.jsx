import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { User2, LogOut } from "lucide-react";
import axios from "axios";
import { setUser } from "../redux/authSlice";

function Navbar() {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // console.log(user);

  const logoutHandler = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/user/logout", {
        withCredentials: true,
      });

      if (res?.data?.success) {
        dispatch(setUser(null));
        navigate("/");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-white shadow">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-4">
        {/* Logo */}
        <div>
          <h1 className="text-2xl font-bold">
            Job<span className="text-[#F83002]">Portal</span>
          </h1>
        </div>

        {/* Nav */}
        <div className="flex items-center gap-12">
          <ul className="flex font-medium items-center gap-5">
            {user && user.role === "recruiter" ? (
              <>
                <li>
                  <Link to="/admin/companies">Companies</Link>
                </li>
                <li>
                  <Link to="/admin/job">Jobs</Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/" className="hover:text-[#F83002]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/jobs" className="hover:text-[#F83002]">
                    Jobs
                  </Link>
                </li>
                <li>
                  <Link to="/browse" className="hover:text-[#F83002]">
                    Browse
                  </Link>
                </li>
              </>
            )}
          </ul>

          {!user ? (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <button className="border px-4 py-1 rounded hover:bg-gray-100">
                  Login
                </button>
              </Link>

              <Link to="/signup">
                <button className="bg-[#6A38C2] text-white px-4 py-1 rounded hover:bg-[#5b30a6]">
                  Signup
                </button>
              </Link>
            </div>
          ) : (
            <div className="relative group">
              {/* Avatar */}
              <img
                src={
                 user?.profile?.profilePhoto  ||
                  "https://static.vecteezy.com/system/resources/thumbnails/027/951/137/small/stylish-spectacles-guy-3d-avatar-character-illustrations-png.png"
                }
                alt="profile"
                className="w-10 h-10 rounded-full cursor-pointer"
              />

              {/* Dropdown */}
              <div className="absolute right-0 mt-2 w-72 bg-white border border-gray-200 rounded-md shadow-lg hidden group-hover:block">
                <div className="p-4">
                  <div className="flex gap-2 items-center">
                    <img
                      src={
                        user?.profile?.profilePhoto ||
                        "https://static.vecteezy.com/system/resources/thumbnails/027/951/137/small/stylish-spectacles-guy-3d-avatar-character-illustrations-png.png"
                      }
                      className="w-10 h-10 rounded-full"
                    />

                    <div>
                      <h4 className="font-medium">{user?.fullName}</h4>
                      <p className="text-sm text-gray-500">{user?.email}</p>
                      <p className="text-sm text-gray-500">
                        {user?.phoneNumber}
                      </p>
                      <p className="text-sm text-gray-500">
                        {user?.profile?.bio}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col mt-3 text-gray-600">
                    {user?.role === "student" && (
                      <div className="flex items-center gap-2 cursor-pointer hover:text-[#6A38C2]">
                        <User2 size={18} />
                        <Link to="/profile">View Profile</Link>
                      </div>
                    )}

                    <div className="flex items-center gap-2 cursor-pointer hover:text-red-500 mt-2">
                      <LogOut size={18} />
                      <button
                        onClick={logoutHandler}
                        className="px-5 py-2 rounded-lg bg-red-500 text-white font-medium shadow hover:bg-red-600 hover:scale-105 transition cursor-pointer"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
