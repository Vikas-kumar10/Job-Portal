import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setAllAppliedJob } from "../components/redux/jobSlice";

const useGetAppliedJobs = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchAppliedJob = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/application/get",
          {
            withCredentials: true,
          }
        );
        console.log(" GEt Applied Data" , res.data.application);
        
        if (res.data.success) {
          console.log(res.data);

          dispatch(setAllAppliedJob(res.data.application));
        }

      } catch (error) {
        console.log(error);
      }
    };

    fetchAppliedJob();
  }, [dispatch]);
};

export default useGetAppliedJobs;