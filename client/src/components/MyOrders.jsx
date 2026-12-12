import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { Delete_Order, Fetch_My_Orders } from "../redux/action/orderAction";
import Loader from "./Loader";

const MyOrders = () => {
    const {myorders,orderloading,createloading} = useSelector((state)=>state.Order);
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(Fetch_My_Orders())
    },[dispatch])
    const handledelete = (id)=>{
       dispatch(Delete_Order(id))
 
    }
  return (
    <div>
        <div className="wrapper mx-2 md:mx-4">
           {myorders?.length===0 ? "":( <h2 className=" uppercase text-2xl md:text-3xl lg:text-4xl font-[700] font-sans my-8 text-center">My Orders({myorders?.length})</h2>)}
  {orderloading ? (<Loader/>): myorders?.length===0 ? (<div>
    <div className="flex justify-center items-center h-[60vh]">
        <h2 className=" text-2xl font-bold font-sans text-center">No Orders Yet</h2>
  </div>
  </div>):(
        <div className="font-sans overflow-x-auto max-w-7xl min-h-screen mx-auto mt-20 mb-10">
        <table className="min-w-full bg-white">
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
                ShippingInfo
              </th>
              <th className="p-4 text-left text-xs font-semibold text-gray-800">
                PricingInfo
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
            {myorders?.map((item,index)=>{
                return (
                    <tr key={index} className="hover:bg-gray-50 border ">
              <td className="p-4 text-[15px] text-gray-800">
                {index+1}
              </td>
              <td className="p-4 text-[15px] text-gray-800">
                <div className="cards flex flex-col gap-2">
                 {item.orderItems.map((cart,index)=>{
                    return (
                        <div key={index} className="card flex gap-6 items-center">
                        <div className="img"><img src={cart.image} className="min-w-28 min-h-28 aspect-square" alt="" /></div>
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
                <span className=" mr-2 font-[600] text-base">Street:</span><span className=" font-[300] font-sans">{item.shippingInfo.address}</span>
                </div>
                <div>
                <span className=" mr-2 font-[600] text-base">City:</span><span className=" font-[300] font-sans">{item.shippingInfo.city}</span>
                </div>
              </td>
              <td className="p-4 space-y-2 text-[15px] text-gray-800">
                <div>
                    <span className=" mr-2 font-[600] text-base font-sans">Subtotal:</span><span className=" font-[300] font-sans">${item.itemsPrice}</span>
                </div>
                <div>
                <span className=" mr-2 font-[600] text-base font-sans">Tax:</span><span className=" font-[300] font-sans">${item.taxPrice}</span>
                </div>
                <div>
                <span className=" mr-2 font-[600] text-base font-sans">ShippingPrice:</span><span className=" font-[300] font-sans">${item.shippingPrice===0.01 ? 0:item.shippingPrice}</span>
                </div>
                <div>
                <span className=" mr-2 font-[600] text-base font-sans">Total Price:</span><span className=" font-[300] font-sans">${item.totalPrice}</span>
                </div>
              </td>
              <td className="p-4 text-[15px] text-gray-800">
                <div>
                    <span className=" mr-2 font-[600] text-lg">Status:</span><span className={` font-[500] font-sans ${item.orderStatus==="Processing"?"text-yellow-500":item.orderStatus==="Shipped"?"text-yellow-700":"text-green-500"}`}>{item.orderStatus}</span>
                </div>
              </td>
              <td className="p-4">
                <button disabled={createloading} onClick={()=>handledelete(item._id)} className={`mr-4 ${createloading ? "cursor-not-allowed":""}`} title="Delete">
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
  )
}

export default MyOrders