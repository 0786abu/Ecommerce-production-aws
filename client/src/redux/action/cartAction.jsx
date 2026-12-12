import axios from "axios";
import { addToCart, removeFromCart, setCarts, setDecrement, setError, setIncrement, setInDecLoading, setLoading } from "../slice/cartSlice";
import { toast } from "react-toastify";




export const Fetch_Carts = ()=>async(dispatch)=>{
    dispatch(setLoading());
    try {
        const {data} = await axios.get("/api/cart/carts",{
            headers: {
                'Content-Type': 'application/json',
            },
            withCredentials: true
        });
        dispatch(setCarts(data.carts));
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
    } finally {
        dispatch(setLoading(false));
    }
}

export const Add_to_Cart = (Item)=>async(dispatch)=>{
    dispatch(setLoading());
    try {
        const {data} = await axios.post("/api/cart/create",Item,{
            headers: {
                'Content-Type': 'application/json',
            },
            withCredentials: true
        });
        dispatch(addToCart(data.cart));
        toast(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally{
        dispatch(setLoading(false));
    }
}
export const Increment_Item = (id)=>async(dispatch)=>{
    dispatch(setInDecLoading());
    try {
        const {data} = await axios.put(`/api/cart/increment/${id}`,{},{
            headers: {
                'Content-Type': 'application/json',
            },
            withCredentials: true,
        });
        dispatch(setIncrement(data.cart));
        toast(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setInDecLoading(false));
    }
}
export const Decrement_Item = (id)=>async(dispatch)=>{
    dispatch(setInDecLoading());
    try {
        const {data} = await axios.put(`/api/cart/decrement/${id}`,{},{
            headers: {
                'Content-Type': 'application/json',
            },
            withCredentials: true,
        });
        dispatch(setDecrement(data.cart));
        toast(data.message)
        dispatch(setInDecLoading(false));
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally{
        dispatch(setInDecLoading(false));
    }
}

export const Remove_Cartt = (id)=>async(dispatch)=>{
    dispatch(setInDecLoading())
    try {
        const {data} = await axios.delete(`/api/cart/delete/${id}`,{
            withCredentials: true
        })
        dispatch(removeFromCart(data.cart));
        toast(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setInDecLoading(false))
    }
}