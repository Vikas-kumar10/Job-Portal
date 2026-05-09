import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setAllJobs } from "../components/redux/jobSlice";

const useGetAllJobs = () => {
  const dispatch = useDispatch();
  const {searchQuery} = useSelector(store => store.job)

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/api/job/get`,
          { withCredentials: true }
        );

        console.log("API DATA:", res.data); // debug

        if (res.data.success) {
          dispatch(setAllJobs(res.data.jobs)); // ✅ correct
        }

      } catch (error) {
        console.log("ERROR:", error);
      }
    };

    fetchJobs();
  }, [dispatch]);
};

export default useGetAllJobs;