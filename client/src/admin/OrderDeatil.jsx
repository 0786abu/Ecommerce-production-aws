
import { CheckCircleOutline, MenuOpen } from '@mui/icons-material';
import Side_Bar from './Side_Bar';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Fetch_Order, Update_Order } from '../redux/action/orderAction';
import { useParams } from 'react-router-dom';
import Loader from '../components/Loader';
const OrderDeatil = () => {
    const {id} = useParams();
    const [side, setSide] = useState(false); // Sidebar state
    const {order,orderloading,createloading} = useSelector((state)=>state.Order);
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(Fetch_Order(id))
    },[dispatch,id])
    const [orderStatus, setOrderStatus] = useState("");

    useEffect(()=>{
        setOrderStatus(order?.orderStatus);
    },[order])
    const stats = ["Processing", "Shipped", "Delivered"];

    const handleupdate = (e)=>{
        e.preventDefault();
        dispatch(Update_Order(id,{orderStatus:orderStatus}));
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
       <h2 className="text-2xl font-extrabold bg-gradient-to-tr from-cyan-300 via-cyan-100 inline-block px-16 rounded-full text-gray-600 py-4">Update Order</h2>
       </div>
     {order?.orderStatus==="Delivered" ? (<div className=' flex justify-center items-center min-h-[80vh]'>
        <div>
            <h2 className=' bg-green-500 text-xl font-[600] text-white p-2 rounded-md'><CheckCircleOutline sx={{marginRight:"10px"}}/>Order Completed</h2>
        </div>
      </div>):(
          <div className="wrapper mt-6">
          <div className="wrapper-1">
              <div className="div">
              {orderloading ? (<Loader/>):(
              <div className="font-sans overflow-x-scroll border mx-4 mt-20 mb-10">
              <table className="w-full bg-white">
                <thead className="bg-gray-100 whitespace-nowrap">
                  <tr>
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
                      Del By User
                    </th>
                  </tr>
                </thead>
                <tbody className="whitespace-nowrap">
                  <tr className="hover:bg-gray-50 ">
                    <td className="p-4 text-[15px] text-gray-800">
                      <div className="cards flex flex-col gap-2">
                       {order?.orderItems?.map((cart,index)=>{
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
                          <span className=" mr-2 font-[600] text-lg">id:</span><span className=" font-[300] font-sans">{order?.paymentInfo.id}</span>
                      </div>
                      <div>
                      <span className=" mr-2 font-[600] text-lg">status:</span><span className=" font-[300] font-sans">{order?.paymentInfo.status}</span>
                      </div>
                    </td>
                    <td className="p-4 text-[15px] text-gray-800">
                      <div>
                          <span className=" mr-2 font-[600] text-lg">Status:</span><span className={` font-[500] font-sans ${order?.orderStatus==="Processing"?"text-yellow-500":order?.orderStatus==="Shipped"?"text-yellow-700":"text-green-500"}`}>{order?.orderStatus}</span>
                      </div>
                    </td>
                    <td className="p-4">
                     {order?.deletedby?.user===true ? "Yes":"No"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
              </div>
              <div className=' my-20 mx-10'>
                  <h2 className=' text-2 font-[800] text-center my-6'>Shipping Info</h2>
                  <div className=' grid grid-cols-2 gap-4'>
                      <input
                        type="text"
                        placeholder="Title"
                        name="role"
                        disabled
                        value={order?.shippingInfo?.name}
                        className="w-full py-2.5 px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm outline-none transition-all"
                      />
                  <input
                    type="text"
                    placeholder="Title"
                    name="role"
                    disabled
                    value={order?.shippingInfo?.address}
                    className="w-full py-2.5 px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm outline-none transition-all"
                  />
                  <input
                    type="text"
                    placeholder="Title"
                    name="role"
                    disabled
                    value={order?.shippingInfo?.city}
                    className="w-full py-2.5 px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm outline-none transition-all"
                  />
                  <input
                    type="text"
                    placeholder="Title"
                    name="role"
                    disabled
                    value={order?.shippingInfo?.country}
                    className="w-full py-2.5 px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm outline-none transition-all"
                  />
                  <input
                    type="text"
                    placeholder="Title"
                    name="role"
                    disabled
                    value={order?.shippingInfo?.postalCode}
                    className="w-full py-2.5 px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm outline-none transition-all"
                  />
                  <input
                    type="text"
                    placeholder="Title"
                    name="role"
                    disabled
                    value={order?.shippingInfo?.state}
                    className="w-full py-2.5 px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm outline-none transition-all"
                  />
                  </div>
              </div>
              <div className=' my-20 mx-10'>
                  <h2 className=' text-2 font-[800] text-center my-6'>Pricing Info</h2>
                  <div className=' grid grid-cols-2 gap-4'>
                     <div className=' space-y-1'>
                      <label htmlFor="" className=' text-base font-[600] font-sans'>Items Price</label>
                     <input
                        type="text"
                        placeholder="Title"
                        name="role"
                        disabled
                        value={`$${order?.itemsPrice}`}
                        className="w-full py-2.5 px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm outline-none transition-all"
                      />
                     </div>
                 <div>
                 <label htmlFor="" className=' text-base font-[600] font-sans'>Tax Price</label>
                 <input
                    type="text"
                    placeholder="Title"
                    name="role"
                    disabled
                    value={`$${order?.taxPrice}`}
                    className="w-full py-2.5 px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm outline-none transition-all"
                  />
                 </div>
                 <div>
                 <label htmlFor="" className=' text-base font-[600] font-sans'>Shipping Price</label>
                 <input
                    type="text"
                    placeholder="Title"
                    name="role"
                    disabled
                    value={`$${order?.shippingPrice}`}
                    className="w-full py-2.5 px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm outline-none transition-all"
                  />
                 </div>
                  <div>
                  <label htmlFor="" className=' text-base font-[600] font-sans'>Total Price</label>
                  <input
                    type="text"
                    placeholder="Title"
                    name="role"
                    disabled
                    value={`$${order?.totalPrice}`}
                    className="w-full py-2.5 px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm outline-none transition-all"
                  />
                  </div>
                  </div>
                  <div className=' mb-10 mt-10'>
                      <h2 className=' text-2 font-[800] text-center my-6'>Update Order</h2>
                     <form action="" onSubmit={handleupdate}>
                     <select value={orderStatus} onChange={(e)=>setOrderStatus(e.target.value)} className=' w-full h-12 border outline-none' name="odrerStatus" id="">
                          {stats.map((st)=> <option key={st} value={st}>{st}</option>  )}
                      </select>
                      <button type="submit" className='my-5 w-full px-5 py-2 text-white font-bold bg-blue-500 rounded-md'>{createloading ? "Loading...":"Update Order"}</button>
                     </form>
                  </div>
              </div>
          </div>
         </div>
     )}
        </div>
    </div>
   </div>
   
  )
}

export default OrderDeatil