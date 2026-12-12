
import { MenuOpen } from '@mui/icons-material';
import Side_Bar from './Side_Bar';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../components/Loader';
import { Admin_Update_User, All_Users, Delete_user } from '../redux/action/userAction';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};
const AllUsers = () => {
    const [side, setSide] = useState(false); // Sidebar state
    const {users, loading,resendloading,deleteloading} = useSelector((state)=>state.Auth)
    const dispatch = useDispatch();
    const [role, setRole] = useState("");   
    const [open, setOpen] = useState(false);
    const [userd ,setUserd] = useState("");
  const handleOpen = (id) => {
    setOpen(true);
    setUserd(id._id);
    setRole(id.role);
};
const handleClose = () => setOpen(false);

const handleupdate = (e)=>{
    e.preventDefault();
    dispatch(Admin_Update_User(role,userd,handleClose))
}
const handledelete = (id)=>{
    dispatch(Delete_user(id))
}


    useEffect(()=>{
        dispatch(All_Users());
    },[dispatch])
  return (
   <div>
     <div className="dashboard-wrapper">
            <Side_Bar side={side} setSide={setSide}/>
      <div className="dashboard-side min-h-screen ">
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Update User
          </Typography>
          <form action="" onSubmit={handleupdate}>
            <div>
            <input
                  type="text"
                  placeholder="Title"
                  name="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full py-2.5 px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm outline-none transition-all"
                />
            </div>
            <button type="submit" className="w-full mt-2 py-2 px-4 text-white bg-blue-500 border-0 rounded-md focus:outline-none hover:bg-blue-600 transition-all">
              {resendloading ? "Loading..." : "Update"}
            </button>
          </form>
        </Box>
      </Modal>
       <div className='my-2 bg-gray-800 p-2 min-[950px]:hidden text-white inline-block rounded-md'>
            <MenuOpen onClick={() => setSide(!side)}/>
        </div>
       <div className="mt-4 text-center" data-aos="fade-right"  data-aos-easing="linear" data-aos-duration="1800">
       <h2 className="text-2xl font-extrabold bg-gray-800 inline-block px-16 rounded-full text-white py-4">All Users</h2>
       </div>
       <div className="wrapper mt-6">
  {loading ? (<Loader/>):(
    <div className="overflow-auto font-[sans-serif] w-[95%] mx-auto">
    <table className="w-full bg-white border">
      <thead className="whitespace-nowrap bg-gray-100 rounded">
        <tr>
          <th className="p-4 text-left text-sm font-semibold text-black">
            User
          </th>
          <th className="p-4 text-left text-sm font-semibold text-black">
            Role
          </th>
          <th className="p-4 text-left text-sm font-semibold text-black">
            isverified
          </th>
          <th className="p-4 text-left text-sm font-semibold text-black">
            Orders
          </th>
          <th className="p-4 text-left text-sm font-semibold text-black">
            Amount
          </th>
          <th className="p-4 text-left text-sm font-semibold text-black">
            Actions
          </th>
        </tr>
      </thead>
      <tbody className="whitespace-nowrap">
       {users?.map((user)=>{
          return(
              <tr key={user._id} className="hover:bg-gray-50">
              <td className="p-4 text-sm text-black">
                <div className="flex items-center cursor-pointer w-max">
                  <img src={user.profile} className="w-10 h-10 object-cover rounded-md shrink-0" />
                  <div className="ml-4">
                    <p className="text-sm text-black">{user.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{user.email}</p>
                  </div>
                </div>
              </td>
              <td className="p-4 text-sm text-black">
                {user.role}
              </td>
              <td className="p-4 text-sm text-black">
                {user.isVerified === true ? 'Yes' : 'No'}
              </td>
              <td className="p-4 text-sm text-black">
                {user.completed_orders}
              </td>
              <td className="p-4">
               ${user.total_amount}
              </td>
             <td className='p-4'>
    <button onClick={()=>handleOpen(user)} className="mr-4" title="Edit">
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 fill-blue-500 hover:fill-blue-700" viewBox="0 0 348.882 348.882">
        <path d="m333.988 11.758-.42-.383A43.363 43.363 0 0 0 304.258 0a43.579 43.579 0 0 0-32.104 14.153L116.803 184.231a14.993 14.993 0 0 0-3.154 5.37l-18.267 54.762c-2.112 6.331-1.052 13.333 2.835 18.729 3.918 5.438 10.23 8.685 16.886 8.685h.001c2.879 0 5.693-.592 8.362-1.76l52.89-23.138a14.985 14.985 0 0 0 5.063-3.626L336.771 73.176c16.166-17.697 14.919-45.247-2.783-61.418zM130.381 234.247l10.719-32.134.904-.99 20.316 18.556-.904.99-31.035 13.578zm184.24-181.304L182.553 197.53l-20.316-18.556L294.305 34.386c2.583-2.828 6.118-4.386 9.954-4.386 3.365 0 6.588 1.252 9.082 3.53l.419.383c5.484 5.009 5.87 13.546.861 19.03z" data-original="#000000" />
        <path d="M303.85 138.388c-8.284 0-15 6.716-15 15v127.347c0 21.034-17.113 38.147-38.147 38.147H68.904c-21.035 0-38.147-17.113-38.147-38.147V100.413c0-21.034 17.113-38.147 38.147-38.147h131.587c8.284 0 15-6.716 15-15s-6.716-15-15-15H68.904C31.327 32.266.757 62.837.757 100.413v180.321c0 37.576 30.571 68.147 68.147 68.147h181.798c37.576 0 68.147-30.571 68.147-68.147V153.388c.001-8.284-6.715-15-14.999-15z" data-original="#000000" />
      </svg>
    </button>
    <button disabled={deleteloading} className="mr-4" onClick={()=>handledelete(user._id)} title="Delete">
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 fill-red-500 hover:fill-red-700" viewBox="0 0 24 24">
        <path d="M19 7a1 1 0 0 0-1 1v11.191A1.92 1.92 0 0 1 15.99 21H8.01A1.92 1.92 0 0 1 6 19.191V8a1 1 0 0 0-2 0v11.191A3.918 3.918 0 0 0 8.01 23h7.98A3.918 3.918 0 0 0 20 19.191V8a1 1 0 0 0-1-1Zm1-3h-4V2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2ZM10 4V3h4v1Z" data-original="#000000" />
        <path d="M11 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Zm4 0v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Z" data-original="#000000" />
      </svg>
    </button>
  </td>
  
            </tr>
          )
       })}
      </tbody>
    </table>
  </div>
  )}


       </div>
        </div>
    </div>
   </div>
   
  )
}

export default AllUsers