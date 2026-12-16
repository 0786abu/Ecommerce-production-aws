import { toast } from "../../components/toast/toast";
import { createOrder, setAdminDelete, setAllOrders, setCreateLoading, setDelete, setError, setLoading, setMyOrders, setOrder, setUpdate } from "../slice/orderSlice"
import axios from "axios";
import { setUser } from "../slice/userSlice";

export const orderCraete = (order,navigate)=>async(dispatch)=>{
    try {
        const {data} = await axios.post("http://localhost:4800/order/create",order,{
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
            },
        })
        dispatch(createOrder(data.order));
        toast(data.message)
        navigate("/success")
        setTimeout(() => {
            window.location.reload();
        }, 200);
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error));
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    }
}
export const Fetch_My_Orders = ()=>async(dispatch)=>{
    dispatch(setLoading())
    try {
        const {data} = await axios.get("http://localhost:4800/order/myorders",{
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
            },
        })
        dispatch(setMyOrders(data.orders));
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error));
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    }
}
export const Fetch_All_Orders = ()=>async(dispatch)=>{
    dispatch(setLoading())
    try {
        const {data} = await axios.get("http://localhost:4800/order/allorders",{
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
            },
        })
        dispatch(setAllOrders(data.orders));
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error));
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    }
}
export const Fetch_Order = (id)=>async(dispatch)=>{
    dispatch(setLoading())
    try {
        const {data} = await axios.get(`http://localhost:4800/order/single/${id}`,{
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
            },
        })
        dispatch(setOrder(data.order));
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error));
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    }
}
export const Update_Order = (id,orderr)=>async(dispatch)=>{
    dispatch(setCreateLoading())
    try {
        const {data} = await axios.put(`http://localhost:4800/order/update/${id}`,orderr,{
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
            },
        })
        dispatch(setUpdate(data.orders));
        dispatch(setUser(data.user))
        toast(data.message)
        window.location.reload();
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error));
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCreateLoading(false))
    }
}
export const Delete_Order = (id)=>async(dispatch)=>{
    dispatch(setCreateLoading())
    try {
        const {data} = await axios.delete(`http://localhost:4800/order/delete/${id}`,{
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
            },
        })
        dispatch(setDelete(data.order));
        toast(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error));
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCreateLoading(false))
    }
}
export const Delete_Admin_Order = (id)=>async(dispatch)=>{
    dispatch(setCreateLoading())
    try {
        const {data} = await axios.delete(`http://localhost:4800/order/delete/${id}`,{
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
            },
        })
        dispatch(setAdminDelete(data.order));
        toast(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error));
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCreateLoading(false))
    }
}
