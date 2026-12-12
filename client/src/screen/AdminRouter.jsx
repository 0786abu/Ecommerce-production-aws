import { Navigate, Outlet } from "react-router-dom";


const AdminRouter = () => {
    const user = JSON.parse(localStorage.getItem('user'));

  return user?.role==="admin" ? <Outlet/> : <Navigate to="/" />;
}

export default AdminRouter