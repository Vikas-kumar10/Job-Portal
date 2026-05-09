import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setCompanies } from '../components/redux/companySlice' // ✅ ADD THIS
const useGetAllCompanies = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchCompanies = async () => {
            try {
                const res = await axios.get(
                    'http://localhost:3000/api/company/get',
                    { withCredentials: true }
                );

                console.log('called');

                if (res.data.success) {
                    dispatch(setCompanies(res.data.companies)); // ✅ now works
                }

            } catch (error) {
                console.log(error);
            }
        };

        fetchCompanies();
    }, [dispatch]); // ✅ add dependency

};

export default useGetAllCompanies;