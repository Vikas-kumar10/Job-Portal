import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "./components/shared/Navbar.jsx";
import Homepage from "./components/Homepage.jsx";
import Login from "./components/auth/Login.jsx";
import Signup from "./components/auth/Signup.jsx";
import Jobs from "./components/Jobs.jsx";
import Browse from "./components/Browse.jsx";
import Profile from "./components/Profile.jsx";
import JobDescription from "./components/JobDescription.jsx";
import Companies from "./components/admin/Companies.jsx";
import CompanyCreate from "./components/admin/CompanyCreate.jsx";
import CompanySetup from "./components/admin/CompanySetup.jsx"
import PostJob from "./components/admin/PostJob.jsx"
import AdminJobs from "./components/admin/AdminJobs.jsx"
import Applicants from "./components/admin/Applicants.jsx"
import ProtectedRoute from "./components/admin/ProtectedRoute.jsx";

const appRouter = createBrowserRouter([
  { path: "/", element: <Homepage /> },
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <Signup /> },
  { path: "/jobs", element: <Jobs /> },
  { path: "/description/:id", element: <JobDescription /> },
  { path: "/browse", element: <Browse /> },
  { path: "/profile", element: <Profile /> },

  // Admin page 
  { path: "/admin/companies", element: <ProtectedRoute><Companies /></ProtectedRoute>  },
  { path: "/admin/companies/create", element: <ProtectedRoute><CompanyCreate/></ProtectedRoute>  },
  { path: "/admin/companies/:id", element: <ProtectedRoute><CompanySetup/></ProtectedRoute>  },
   { path: "/admin/job", element: <ProtectedRoute> <AdminJobs/> </ProtectedRoute>},
  { path: "/admin/companies/jobpost", element: <ProtectedRoute><PostJob/></ProtectedRoute>  },
  { path: "/admin/jobs/:id/applicants", element: <ProtectedRoute> <Applicants/></ProtectedRoute> },
]);

function App() {
  return (
    <>
      <RouterProvider router={appRouter} />
    </>
  );
}

export default App;
