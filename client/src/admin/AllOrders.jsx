
import { MenuOpen } from '@mui/icons-material';
import Side_Bar from './Side_Bar';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Delete_Admin_Order, Fetch_All_Orders } from '../redux/action/orderAction';
import Loader from '../components/Loader';
import { Link } from 'react-router-dom';
const AllOrdres = () => {
    const [side, setSide] = useState(false); // Sidebar state

    const {orderloading,orders,createloading} = useSelector((state)=>state.Order);
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(Fetch_All_Orders());
    },[dispatch])
    const handledelete = (id)=>{
        dispatch(Delete_Admin_Order(id))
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
       <h2 className="text-2xl font-extrabold bg-gradient-to-tr from-cyan-300 via-cyan-100 inline-block px-16 rounded-full text-gray-600 py-4">Admin Dashboard</h2>
       </div>
       <div className="wrapper mt-6">
        <div className=' w-full'>
        {orderloading ? (<Loader/>): orders?.length===0 ? (<div className=' flex justify-center items-center h-[60vh]'>
            <h2 className=' text-2xl font-bold font-sans'>No Orders</h2>
        </div>):(
            <div className="font-sans overflow-x-scroll border mx-4 mt-20 mb-10">
            <table className="w-full bg-white">
              <thead className="bg-gray-100 whitespace-nowrap">
                <tr>
                  <th className="p-4 text-left text-xs font-semibold text-gray-800">
                    No
                  </th>
                  <th className="p-4 text-left text-xs font-semibold text-gray-800">
                    Items Info
                  </th>
                  <th className="p-4 text-left text-xs font-semibold text-gray-800">
                    PaymentInfo
                  </th>
                  <th className="p-4 text-left text-xs font-semibold text-gray-800">
                    Order Status
                  </th>
                  <th className="p-4 text-left text-xs font-semibold text-gray-800">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="whitespace-nowrap">
                {orders?.map((item,index)=>{
                    return (
                        <tr key={index} className="hover:bg-gray-50 ">
                  <td className="p-4 text-[15px] text-gray-800">
                    {index+1}
                  </td>
                  <td className="p-4 text-[15px] text-gray-800">
                    <div className="cards flex flex-col gap-2">
                     {item.orderItems.map((cart,index)=>{
                        return (
                            <div key={index} className="card flex gap-6 items-center">
                            <div className="img"><img src={cart.image} className="max-w-28 max-h-28 aspect-square" alt="" /></div>
                            <div>
                              <h3 className=" font-sans">{cart.title.slice(0,20)}...</h3>
                              <div>
                    <span className=" mr-2 font-[600] text-base">Price:</span><span className=" font-[300] font-sans">${cart.price}</span>
                    </div>
                    <div>
                    <span className=" mr-2 font-[600] text-base">Quantity:</span><span className=" font-[300] font-sans">{cart.quantity}</span>
                    </div>
                            </div>
                        </div>
                        )
                     })}
                    </div>
                  </td>
                  <td className="p-4 text-[15px] text-gray-800">
                    <div>
                        <span className=" mr-2 font-[600] text-lg">id:</span><span className=" font-[300] font-sans">{item.paymentInfo.id}</span>
                    </div>
                    <div>
                    <span className=" mr-2 font-[600] text-lg">status:</span><span className=" font-[300] font-sans">{item.paymentInfo.status}</span>
                    </div>
                  </td>
                  <td className="p-4 text-[15px] text-gray-800">
                    <div>
                        <span className=" mr-2 font-[600] text-lg">Status:</span><span className={` font-[500] font-sans ${item.orderStatus==="Processing"?"text-yellow-500":item.orderStatus==="Shipped"?"text-yellow-700":"text-green-500"}`}>{item.orderStatus}</span>
                    </div>
                  </td>
                  <td className="p-4">
                   <Link to={`/admin/dashboard/orderdetail/${item._id}`}>
                   <button className="mr-4" title="Edit">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 fill-blue-500 hover:fill-blue-700" viewBox="0 0 348.882 348.882">
                        <path d="m333.988 11.758-.42-.383A43.363 43.363 0 0 0 304.258 0a43.579 43.579 0 0 0-32.104 14.153L116.803 184.231a14.993 14.993 0 0 0-3.154 5.37l-18.267 54.762c-2.112 6.331-1.052 13.333 2.835 18.729 3.918 5.438 10.23 8.685 16.886 8.685h.001c2.879 0 5.693-.592 8.362-1.76l52.89-23.138a14.985 14.985 0 0 0 5.063-3.626L336.771 73.176c16.166-17.697 14.919-45.247-2.783-61.418zM130.381 234.247l10.719-32.134.904-.99 20.316 18.556-.904.99-31.035 13.578zm184.24-181.304L182.553 197.53l-20.316-18.556L294.305 34.386c2.583-2.828 6.118-4.386 9.954-4.386 3.365 0 6.588 1.252 9.082 3.53l.419.383c5.484 5.009 5.87 13.546.861 19.03z" data-original="#000000" />
                        <path d="M303.85 138.388c-8.284 0-15 6.716-15 15v127.347c0 21.034-17.113 38.147-38.147 38.147H68.904c-21.035 0-38.147-17.113-38.147-38.147V100.413c0-21.034 17.113-38.147 38.147-38.147h131.587c8.284 0 15-6.716 15-15s-6.716-15-15-15H68.904C31.327 32.266.757 62.837.757 100.413v180.321c0 37.576 30.571 68.147 68.147 68.147h181.798c37.576 0 68.147-30.571 68.147-68.147V153.388c.001-8.284-6.715-15-14.999-15z" data-original="#000000" />
                      </svg>
                    </button>
                   </Link>
                    <button disabled={createloading} onClick={()=>handledelete(item._id)} className={` mr-4 ${createloading ? "cursor-not-allowed":""}`} title="Delete">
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
   </div>
   
  )
}

export default AllOrdres