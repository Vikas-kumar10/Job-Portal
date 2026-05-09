import React, { useState } from "react";
import Navbar from "./shared/Navbar";
import { Contact, Mail, Pen } from "lucide-react";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "../hooks/useGetAppliedJobs";

const Profile = () => {
  useGetAppliedJobs();

  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);

  // const isResume = user?.profile?.resume ? true : false;

  const resume = user?.profile?.resume?.[0];

  return (
    <div>
      <Navbar />

      {/* Profile Card */}
      <div className="max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl my-5 p-8">
        {/* Top Section */}
        <div className="flex justify-between">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="h-24 w-24 rounded-full overflow-hidden bg-gray-100">
              <img
                src={
                  user?.profile?.profilePhoto ||
                  "https://static.vecteezy.com/system/resources/thumbnails/027/951/137/small/stylish-spectacles-guy-3d-avatar-character-illustrations-png.png"
                }
                alt="profile"
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <h1 className="font-medium text-xl">{user?.fullName}</h1>

              <p className="text-gray-600">
                {user?.profile?.bio || "No bio available"}
              </p>
            </div>
          </div>

          {/* Edit Button */}
          <button onClick={() => setOpen(true)} className="cursor-pointer">
            <Pen size={18} />
          </button>
        </div>

        {/* Contact */}
        <div className="my-6 space-y-2 text-gray-700">
          <div className="flex items-center gap-3">
            <Mail size={18} />
            <span>{user?.email}</span>
          </div>

          <div className="flex items-center gap-3">
            <Contact size={18} />
            <span>{user?.phoneNumber}</span>
          </div>
        </div>

        {/* Skills */}
        <div className="my-5">
          <h1 className="font-semibold mb-2">Skills</h1>

          <div className="flex flex-wrap gap-2">
            {user?.profile?.skills?.length > 0 ? (
              user.profile.skills.map((item, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-sm bg-blue-50 text-blue-700 rounded-full"
                >
                  {item}
                </span>
              ))
            ) : (
              <span className="text-gray-500">No skills added</span>
            )}
          </div>
        </div>

        {/* Resume */}
        <div className="mt-5">
          <h1 className="font-semibold mb-2">Resume</h1>

          {resume ? (
            <a
              href={resume.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              {resume.originalName}
            </a>
          ) : (
            <span className="text-gray-500">No resume uploaded</span>
          )}
        </div>
      </div>

      {/* Applied Jobs */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl p-5">
        <h1 className="font-bold text-lg my-5">Applied Jobs</h1>

        <AppliedJobTable />
      </div>

      {/* Dialog */}
      <UpdateProfileDialog open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;
