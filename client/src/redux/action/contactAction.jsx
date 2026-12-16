/* eslint-disable react-refresh/only-export-components */
import axios from "axios"
import { setContacts, setCraeteContact, setCreateLoading, setDelete, setError, setLoading } from "../slice/contactSlice";
import { toast } from "../../components/toast/toast";

export const CreateContact = (contactt)=>async(dispatch)=>{
    dispatch(setCreateLoading())
    try {
        const {data} = await axios.post("http://localhost:4800/contact/create",contactt,{
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
            },
        });
        dispatch(setCraeteContact(data.contact));
        toast(data.message)
    } catch (error) {
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error));
    } finally {
        dispatch(setCreateLoading(false))
    }
}

export const Fetch_Contacts = ()=>async(dispatch)=>{
    dispatch(setLoading())
    try {
        const {data} = await axios.get("http://localhost:4800/contact/contacts",{
            withCredentials: true
        });
        dispatch(setContacts(data.contacts));
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error));
    }
}


export const Delete_Contact = (id)=>async(dispatch)=>{
    dispatch(setCreateLoading())
    try {
        const {data} = await axios.delete(`http://localhost:4800/contact/delete/${id}`,{
            withCredentials: true
        });
        dispatch(setDelete(data.contact))
        toast(data.message)
    } catch (error) {
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error));
    } finally {
        dispatch(setCreateLoading(false))
    }
}
