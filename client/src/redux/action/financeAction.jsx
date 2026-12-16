import axios from "axios"
import { setError, setLoading, setTransactions } from "../slice/financeSlice";
import { toast } from "../../components/toast/toast";

export const fetch_Transaction = ()=>async(dispatch)=>{
    dispatch(setLoading());
    try {
        const {data} = await axios.get("http://localhost:4800/finance/get",{
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
            }
        });
        dispatch(setTransactions(data.finance));
    } catch (error) {
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
    }
}
