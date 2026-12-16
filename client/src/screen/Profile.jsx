import { Edit } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal'
import { useEffect, useState } from "react";
import { toast } from "../components/toast/toast";
import { Update_User } from "../redux/action/userAction";
import { setLoading } from "../redux/slice/userSlice";

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    boxShadow: 24,
    p: 4,
  };
const Profile = ()=>{
    const {user,loading} = useSelector((state)=>state.Auth)
    const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const dispatch = useDispatch();
  const [userData, setUserData] = useState({
    name:"",
    email:""
  })
  const [profile, setProfile] = useState("")
  const handlechange = (e)=>{
    const file = e.target.files[0];
    setProfile(file);
  }

  useEffect(()=>{
    setUserData({name:user?.name, email:user?.email})
    setProfile(user?.profile)
  },[user])

  const uploadimage = async ()=>{
    dispatch(setLoading())
    const data = new FormData();
    data.append("file", profile);
    data.append("upload_preset", "profile_burger");
    try {
      const response = await fetch('https://api.cloudinary.com/v1_1/dvshyja15/image/upload', {
        method: 'POST',
        body: data,
      });
      const url = await response.json();
      return url.secure_url;
    } catch (error) {
      toast.error(error)
    } finally {
        dispatch(setLoading(false))
    }
  }
  const handlesubmit = async(e)=>{
    e.preventDefault();
    try {
      if(profile !== user?.profile){
        const url = await uploadimage();
        const updatedUserData = { name: userData.name, email: userData.email, profile: url };
        dispatch(Update_User(updatedUserData,handleClose))
      }
      const updatedUserData = { name: userData.name, email: userData.email };
        dispatch(Update_User(updatedUserData,handleClose))
    } catch (error) {
      toast.error(error)
    }
  }
    return(
        <div className=" min-h-screen">
              <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Text in a modal
          </Typography>
  <div className="p-4 mx-auto max-w-xl bg-white font-[sans-serif]">
  <h1 className="text-2xl text-gray-800 font-bold text-center">Contact us</h1>
  <form className="mt-8 space-y-4" onSubmit={handlesubmit}>
    <input type="text" name="name" value={userData.name} onChange={(e)=>setUserData({...userData,name:e.target.value})} placeholder="Name" className="w-full py-2.5 px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm outline-none transition-all" />
    <input type="email" name="email" value={userData.email} onChange={(e)=>setUserData({...userData,email:e.target.value})}  placeholder="Email" className="w-full py-2.5 px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm outline-none transition-all" />
   <input type="file" onChange={handlechange} className="w-full text-gray-500 font-medium text-base bg-gray-100 file:cursor-pointer cursor-pointer file:border-0 file:py-2 file:px-4 file:mr-4 file:bg-gray-800 file:hover:bg-gray-700 file:text-white rounded" />

    <button type="submit" className="text-white bg-black hover:bg-gray-900 tracking-wide text-sm px-4 py-2.5 w-full outline-none">{loading ? "loading...":"Update"}</button>
  </form>
         </div>
        </Box>
      </Modal>
             <div className="wrapper">
             <div className="img relative before:absolute before:inset-0 before:z-10 before:bg-black before:opacity-60">
                <img src="/images/profile_banner.jpg" className=" h-[300px] w-full object-cover" alt="" />
                <div className=" absolute -bottom-16 sm:-bottom-24 left-[50%] translate-x-[-50%] z-30">
                    <img src={user?.profile} className="sm:h-44 sm:w-44 h-32 w-32 rounded-full object-cover border-white border-8" alt="" />
                </div>
            </div>

            <div className="user w-[500px] max-md:w-[400px] max-[500px]:w-[350px] mx-auto my-28 border p-4 space-y-6 rounded-lg shadow-lg">
                <div className=" flex justify-between items-center border-b pb-1">
                    <span className=" text-lg font-bold font-sans">Name :</span>
                    <span>{user?.name}</span>
                </div>
                <div className=" flex justify-between items-center border-b pb-1">
                    <span className=" text-lg font-bold font-sans">Email :</span>
                    <span>{user?.email}</span>
                </div>
                <div className=" flex justify-between items-center border-b pb-1">
                    <span className=" text-lg font-bold font-sans">Role :</span>
                    <span>{user?.role}</span>
                </div>
                <div className=" flex justify-between items-center border-b pb-1">
                    <span className=" text-lg font-bold font-sans">orders :</span>
                    <span>{user?.completed_orders}</span>
                </div>
                <div className=" flex justify-between items-center border-b pb-1">
                    <span className=" text-lg font-bold font-sans">orders amount :</span>
                    <span>${user?.total_amount}</span>
                </div>
                <div className=" flex justify-between items-center border-b pb-1">
                    <span className=" text-lg font-bold font-sans">Edit</span>
                    <span><Edit onClick={handleOpen} style={{color:"green",cursor:"pointer"}}/></span>
                </div>
            </div>
             </div>
        </div>
    )
}

export default Profile;
