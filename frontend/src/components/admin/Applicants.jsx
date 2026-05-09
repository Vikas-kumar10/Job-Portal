import React, { useEffect } from 'react'
import ApplicantsTable from "./ApplicantsTable.jsx"
import Navbar from '../shared/Navbar.jsx'
import { useParams } from 'react-router-dom'
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setAllApplicants } from '../redux/applicationSlice.js';


function Applicants() {
    const params = useParams();
    const dispatch = useDispatch();
    const {applicants} = useSelector(store => store.application)

    useEffect(() => {
  const fetchAllApplicant = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/api/application/${params.id}/applicants`,
        {
          withCredentials: true,
        }
      );

      console.log("Data hai",res.data.job);

      if (res.data.success) {
  dispatch(setAllApplicants(res.data.job.applications));
}

    } catch (error) {
      console.log(error);
    }
  };

  fetchAllApplicant();

}, [params.id, dispatch]);
  return (
   <div>
            <Navbar/>
            <div className='max-w-7xl mx-auto'>
                <h1 className='font-bold text-xl my-5'>Applicants ({applicants?.applications?.length})</h1>
                <ApplicantsTable />
            </div>
        </div>
  )
}

export default Applicants
