
import { Delete, MenuOpen } from '@mui/icons-material';
import Side_Bar from './Side_Bar';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Delete_Contact, Fetch_Contacts } from '../redux/action/contactAction';
import { Button } from '@mui/material';
import Loader from '../components/Loader';
const Contacts = () => {
    const [side, setSide] = useState(false); // Sidebar state
    const {contacts,createloading,contactloading} = useSelector((state)=>state.Contact);
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(Fetch_Contacts())
    },[dispatch])
    const handledelete = (id)=>{
        dispatch(Delete_Contact(id))
    }

  return (
   <div>
     <div className="dashboard-wrapper">
            <Side_Bar side={side} setSide={setSide}/>
      <div className="dashboard-side min-h-screen ">
        
       <div className='my-2 bg-gray-800 p-2 min-[950px]:hidden text-white inline-block rounded-md'>
            <MenuOpen onClick={() => setSide(!side)}/>
        </div>
       <div className="mt-2 text-center" data-aos="fade-right"  data-aos-easing="linear" data-aos-duration="1800">
       <h2 className="text-2xl font-extrabold bg-gray-800 inline-block px-16 rounded-full text-white py-4">Contacts</h2>
       </div>
       <div className="wrapper mt-6">
        {contactloading ? (<Loader/>) :contacts?.length===0 ? (<div className=' flex justify-center items-center h-[80vh]'>
            <h2 className=' text-2xl font-[700] font-sans'>No contacts yet</h2>
        </div>):(
            <div className=''>
            {contacts?.map((item)=>{
                return(
                    <div key={item._id} className="card relative w-[400px] bg-gray-800 my-6 mx-auto border rounded-md hover:-translate-y-2 duration-300 hover:shadow-md p-8">
                        <div className=' absolute top-2 right-2'>
                            <Button disabled={createloading} onClick={()=>handledelete(item._id)} sx={{color:"white",":hover":{background:"red",transition:"0.2s"}}} variant='contained'><Delete/></Button>
                        </div>
                <div className=' flex justify-between items-center my-4 border-b pb-1'>
                    <span className='text-white text-lg font-[700] font-sans'>Name :</span>
                    <span className='text-white'>{item.name}</span>
                </div>
                <div className=' flex justify-between items-center my-4 border-b pb-1'>
                    <span className='text-white text-lg font-[700] font-sans'>Email :</span>
                    <span className='text-white'>{item.email}</span>
                </div>
                <div className=' flex justify-between items-center my-4 border-b pb-1'>
                    <span className='text-white text-lg font-[700] font-sans'>Address :</span>
                    <span className='text-white'>{item.address}</span>
                </div>
                <div className=' flex justify-between items-center my-4 border-b pb-1'>
                    <span className='text-white text-lg font-[700] font-sans'>Phone :</span>
                    <span className='text-white'>{item.phone}</span>
                </div>
                <div className=' flex items-center my-4 flex-col border-b pb-1'>
                    <span className='text-white text-lg font-[700] font-sans'>Message</span>
                    <span className='text-white'>{item.message}</span>
                </div>
            </div>
                )
            })}
        </div>
        )}
       </div>
        </div>
    </div>
   </div>
   
  )
}

export default Contacts