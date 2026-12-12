import { Navigate, Outlet } from "react-router-dom";


const UserRouter = () => {
    const user = JSON.parse(localStorage.getItem('user'));

  return user ? <Outlet/> : <Navigate to="/" />;
}

export default UserRouter