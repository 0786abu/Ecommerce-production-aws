import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "../redux/slice/userSlice";
import { Registerr } from "../redux/action/userAction";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";


const Register = () => {
    const {loading} = useSelector((state)=>state.Auth)
    const user = JSON.parse(localStorage.getItem("user"))
    const navigate = useNavigate()
    useEffect(() => {
        if (user?.name) {
            navigate("/");
        }
    }, [user, navigate]);
    const [userData, setUserData] = useState({
        name:"",
        email:"",
        password:"",
    })
    const dispatch = useDispatch();
    const [profile, setProfile] = useState(null);
    const [prev, setPrev] = useState(null);
    const handlechange = (e)=>{
        const file = e.target.files[0];
            setProfile(file);
            setPrev(URL.createObjectURL(file));
    }

    const uploadimage = async()=>{
        const data = new FormData();
        data.append("file",profile);
        data.append("upload_preset", "profile_burger");
        dispatch(setLoading())
        try {
            const response = await fetch('https://api.cloudinary.com/v1_1/dvshyja15/image/upload', {
              method: 'POST',
              body: data,
            });
            const url = await response.json();
            return url.secure_url;
          } catch (error) {
            console.log(error);
          } finally {
            dispatch(setLoading(false))
          }
    }
    const handleSubmit = async(e)=>{
        e.preventDefault();
        try {
            const url = await uploadimage();
            const updatedUserData = { ...userData, profile: url };
            dispatch(Registerr(updatedUserData,navigate))
        } catch (error) {
            toast.error(error)
        }
    }
  return (
    <div className=" flex justify-center bg-[url('/images/register1.jpg')] bg-current bg-no-repeat bg-center items-center min-h-screen">
     <div className=" justify-center border my-10 border-gray-300 rounded-2xl font-[sans-serif] backdrop-blur-lg max-[400px]:w-full w-[350px] sm:w-[500px] max-[400px]:mx-2 mx-auto p-4">
  <div className="max-w-md w-full mx-auto p-2 md:p-8">
    <div className="text-center my-2">
      <img src={prev ? prev : "https://photo4express.fr/storage/2021/06/Hamid-400x400.jpg"} className=" w-20 h-20 rounded-full object-cover m-auto" alt="" />
    </div>
    <form onSubmit={handleSubmit} className="">
      <div className="space-y-6">
      <div>
          <label className="text-gray-800 text-sm mb-2 block">Name</label>
          <input name="name" type="text" value={userData.name} onChange={(e)=>setUserData({...userData,name:e.target.value})} className="text-gray-800 bg-white border border-gray-300 w-full text-sm px-4 py-3 rounded-md outline-blue-500" placeholder="Enter Name" />
        </div>
        <div>
          <label className="text-gray-800 text-sm mb-2 block">Email</label>
          <input name="email" type="email" value={userData.email} onChange={(e)=>setUserData({...userData,email:e.target.value})}  className="text-gray-800 bg-white border border-gray-300 w-full text-sm px-4 py-3 rounded-md outline-blue-500" placeholder="Enter email" />
        </div>
        <div>
          <label className="text-gray-800 text-sm mb-2 block">Password</label>
          <input name="password" type="password" value={userData.password} onChange={(e)=>setUserData({...userData,password:e.target.value})}  className="text-gray-800 bg-white border border-gray-300 w-full text-sm px-4 py-3 rounded-md outline-blue-500" placeholder="Enter password" />
        </div>
          <div>
          <input type="file" onChange={handlechange}
        className="w-full text-gray-500 font-medium text-base bg-gray-100 file:cursor-pointer cursor-pointer file:border-0 file:py-2.5 file:px-4 file:mr-4 file:bg-gray-800 file:hover:bg-gray-700 file:text-white rounded" />
          </div>
        <div className="flex items-center">
          <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 shrink-0 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
          <label htmlFor="remember-me" className="text-white ml-3 block text-sm">
            I accept the <a href="javascript:void(0);" className="text-blue-600 font-semibold hover:underline ml-1">Terms and Conditions</a>
          </label>
        </div>
      </div>
      <div className="!mt-8">
        <button type="submit" className="w-full py-3 px-4 text-sm tracking-wider font-semibold rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none">
          {loading ? "Loading...":"Create an account"}
        </button>
      </div>
      <p className="text-white text-sm mt-6 text-center">Already have an account? <Link to="/login" className="text-blue-600 font-semibold hover:underline ml-1">Login here</Link></p>
    </form>
  </div>
</div>

    </div>
  )
}

export default Register