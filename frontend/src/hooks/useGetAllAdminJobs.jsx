import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setAllAdminJobs } from "../components/redux/jobSlice";

function useGetAllAdminJobs() {
   const dispatch = useDispatch();

  useEffect(() => {
    const fetchAllAdminJobs = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/job/getadmin",
          { withCredentials: true }
        );

        console.log("API DATA:", res.data); // debug

        if (res.data.success) {
          dispatch(setAllAdminJobs(res.data.jobs)); // ✅ correct
        }

      } catch (error) {
        console.log("ERROR:", error);
      }
    };

    fetchAllAdminJobs();
  }, [dispatch]);
}

export default useGetAllAdminJobs
