
import { HighlightOff, MenuOpen } from '@mui/icons-material';
import Side_Bar from './Side_Bar';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Delete_Productt, Fetch_Products } from '../redux/action/productAction';
import { Edit } from 'lucide-react';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
const AllProducts = () => {
    const [side, setSide] = useState(false);
    const {products,createloading,loading} = useSelector((state)=>state.Product);
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(Fetch_Products());
    },[dispatch])
    const handledleete = (id)=>{
        dispatch(Delete_Productt(id))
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
       <h2 className="text-2xl font-extrabold bg-gradient-to-tr from-cyan-300 via-cyan-100 inline-block px-16 rounded-full text-gray-600 py-4">All Products</h2>
       </div>
     {loading ? (<Loader/>):(
          <div className="wrapper mt-6 mx-2">
          <div className="cards grid grid-cols-4 gap-4 max-w-6xl mx-auto">
              {products?.map((item)=>{
                  return(
                      <div key={item._id} className=' relative'>
                          <div className=' absolute cursor-pointer hover:text-green-700 duration-300 top-2 right-2 text-green-500'>
                            <Link to={`/admin/dashboard/update/${item._id}`}>
                            <Edit/>
                            </Link>
                          </div>
                          <div onClick={()=>handledleete(item._id)} className={` absolute cursor-pointer hover:text-red-700 duration-300 top-2 left-2 text-red-500 ${createloading ? "cursor-not-allowed":""}`}>
                              <HighlightOff/>
                          </div>
                        <Link to={`/detail/${item._id}`}><img src={item.images[0]} className=' aspect-square w-full' alt="" /></Link>
                          <div className='p-2'>
                              <p>{item.title.slice(0,25)}...</p>
                              <p>${item.price}</p>
                          </div>
                      </div>
                  )
              })}
          </div>
         </div>
     )}
        </div>
    </div>
   </div>
   
  )
}

export default AllProducts