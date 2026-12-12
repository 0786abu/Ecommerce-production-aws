import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { Login_user } from "../redux/action/userAction";
import { Link, useNavigate } from "react-router-dom";


const Login = () => {
    const {loading} = useSelector((state)=>state.Auth)
    const navigate = useNavigate()
    const user = JSON.parse(localStorage.getItem("user"))
    useEffect(() => {
        if (user?.name) {
            navigate("/");
        }
    }, [user, navigate]);
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const dispatch = useDispatch();    
    const handleSubmit = async(e)=>{
        e.preventDefault();
        const userData = {email,password}
        dispatch(Login_user(userData,navigate))
    }
  return (
    <div className=" flex justify-center bg-[url('/images/login1.jpg')] bg-no-repeat bg-cover bg-center items-center min-h-screen">
     <div className=" justify-center border border-gray-300 rounded-2xl backdrop-blur-lg font-[sans-serif] max-[400px]:w-full w-[350px] sm:w-[500px] mx-auto max-[400px]:mx-2 p-4">
  <div className="max-w-md w-full mx-auto p-2 md:p-8">
    <h2 className=" my-4 text-2xl font-[800] font-sans text-center text-white">Login Here</h2>
    <form onSubmit={handleSubmit}>
      <div className="space-y-6">
        <div>
          <label className="text-white text-sm mb-2 block">Email</label>
          <input name="email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)}  className="text-gray-800 bg-white border border-gray-300 w-full text-sm px-4 py-3 rounded-md outline-blue-500" placeholder="Enter email" />
        </div>
        <div>
          <label className="text-white text-sm mb-2 block">Password</label>
          <input name="password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)}  className="text-gray-800 bg-white border border-gray-300 w-full text-sm px-4 py-3 rounded-md outline-blue-500" placeholder="Enter password" />
        </div>
        <div className="flex items-center">
          <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 shrink-0 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
          <label htmlFor="remember-me" className="text-gray-800 ml-3 block text-sm">
            I accept the <a href="javascript:void(0);" className="text-blue-600 font-semibold hover:underline ml-1">Terms and Conditions</a>
          </label>
        </div>
      </div>
      <div className="!mt-8">
        <button type="submit" className="w-full py-3 px-4 text-sm tracking-wider font-semibold rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none">
          {loading ? "Loading...":"Login"}
        </button>
      </div>
      <p className="text-white text-sm mt-6 text-center">have an no account? <Link to="/register" className="text-blue-600 font-semibold hover:underline ml-1">Register here</Link></p>
    </form>
  </div>
</div>

    </div>
  )
}

export default Login
