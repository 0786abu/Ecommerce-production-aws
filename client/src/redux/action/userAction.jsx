import axios from "axios"
import { setAdmin_Update_User, setDelete, setDeleteLoading, setError, setLoading, setResendLoading, setUser, setUsers } from "../slice/userSlice"
import { toast } from "../../components/toast/toast"

export const Registerr = (user,navigate)=>async(dispatch)=>{
    dispatch(setLoading())
    try {
        const {data} = await axios.post("http://localhost:4800/user/register",user,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        })
        dispatch(setUser(data.user))
        toast(data.message)
        navigate("/verification")
            window.location.reload();
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setLoading(false))
    }
}

// eslint-disable-next-line react-refresh/only-export-components
export const verifyOTP = (otp,navigate)=>async(dispatch)=>{
    dispatch(setLoading())
    try {
        const {data} = await axios.post("http://localhost:4800/user/verify",{otp},{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        })
        toast(data.message)
        localStorage.setItem("user",JSON.stringify(data.user))
        navigate("/");
        localStorage.removeItem("email")
        window.location.reload();
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setLoading(false))
    }
}
// eslint-disable-next-line react-refresh/only-export-components
export const Resend_Email = (email,timeLeft)=>async(dispatch)=>{
    dispatch(setResendLoading())
    try {
        const {data} = await axios.post("http://localhost:4800/user/resend",{email},{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        })
        toast(data.message)
        timeLeft(60);
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setResendLoading(false))
    }
}


export const Logoutt = ()=>async(dispatch)=>{
    dispatch(setLoading())
    try {
        const {data} = await axios.get("http://localhost:4800/user/logout",{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        })
        localStorage.removeItem("user");
        toast(data.message)
        window.location.reload();
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setLoading(false))
    }
}
// eslint-disable-next-line react-refresh/only-export-components
export const Single_User = ()=>async(dispatch)=>{
    dispatch(setLoading())
    try {
        const {data} = await axios.get("http://localhost:4800/user/single",{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        })
        dispatch(setUser(data.user))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
    } finally {
        dispatch(setLoading(false))
    }
}
// eslint-disable-next-line react-refresh/only-export-components
export const Login_user = (userr,navigate)=>async(dispatch)=>{
    dispatch(setLoading())
    try {
        const {data} = await axios.post("http://localhost:4800/user/login",userr,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        })
        localStorage.setItem("user", JSON.stringify(data.user))
        toast(data.message)
        navigate("/");
        window.location.reload();
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setLoading(false))
    }
}

// eslint-disable-next-line react-refresh/only-export-components
export const Update_User = (userr,close)=>async(dispatch)=>{
    dispatch(setLoading())
    try {
        const {data} = await axios.put("http://localhost:4800/user/update",userr,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        })
        dispatch(setUser(data.user))
        localStorage.setItem("user", JSON.stringify(data.user))
        toast(data.message)
        close()
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setLoading(false))
    }
}
// eslint-disable-next-line react-refresh/only-export-components
export const Admin_Update_User = (role,id,close)=>async(dispatch)=>{
    dispatch(setResendLoading())
    try {
        const {data} = await axios.put(`http://localhost:4800/user/admin/update/${id}`,{role},{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        })
        dispatch(setAdmin_Update_User(data.user))
        toast(data.message)
        close()
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setResendLoading(false))
    }
}
// eslint-disable-next-line react-refresh/only-export-components
export const All_Users = ()=>async(dispatch)=>{
    dispatch(setLoading())
    try {
        const {data} = await axios.get("http://localhost:4800/user/allusers",{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        })
        dispatch(setUsers(data.users))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setLoading(false))
    }
}
// eslint-disable-next-line react-refresh/only-export-components
export const Delete_user = (id)=>async(dispatch)=>{
    dispatch(setDeleteLoading())
    try {
        const {data} = await axios.delete(`http://localhost:4800/user/delete/${id}`,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        })
        dispatch(setDelete(data.user))
        toast(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setDeleteLoading(false))
    }
}
