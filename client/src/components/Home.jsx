import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Fetch_Discounted, Fetch_Popular } from "../redux/action/productAction";
import Loader from "./Loader";
import { Link } from "react-router-dom";
import Starr from "./Starr";



const Home = () => {
  const {popular,popularloading,discounted,discloading} = useSelector((state)=>state.Product);
  const dispatch = useDispatch();
  useEffect(()=>{
    dispatch(Fetch_Popular())
    dispatch(Fetch_Discounted())
  },[dispatch])
  return (
    <div>
        <div className="wrapper overflow-hidden">
            <div className="hero relative bg-[url('/images/hero-sectionnew.jpg')] bg-cover bg-center bg-no-repeat min-h-[100vh]">
                <div className="content absolute top-[50%] left-[10%] translate-x-[-10%] translate-y-[-50%] max-[500px]:left-[15%] max-[500px]:translate-x-[-15%] max-[500px]:w-[300px] w-[400px]">
                  <p className=" border-l border-orange-500 text-lg mb-2 pl-2 font-[500] text-gray-800">Best Ear <br /> Headphones</p>
                  <h2 className="text-5xl font-[700] leading-[55px]">Find your Beats Studio.</h2>
                  <Link to="/shop">
                  <button className=" px-4 py-1 bg-transparent text-black hover:text-white mt-4 before:duration-300 before:transition-all relative before:absolute before:w-full before:h-full before:bg-black before:-z-10 before:top-0 before:bottom-0 before:-left-[100%] border-2 overflow-hidden hover:before:left-0 border-black ">Shop Now</button>
                  </Link>
                </div>
            </div>

            <div className="aboutt flex justify-around items-center max-lg:flex-col gap-10 my-28 px-4">
        <div className="about-content" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="100">
        <p className=' text-4xl font-bold max-sm:text-2xl'>Top Rated Devices</p>
        <p className=' text-2xl my-4 max-sm:text-lg'>The Most Popular Devices On This Site</p>
        <p className=' w-96 my-4 max-sm:w-80'>Explore the latest popular devices revolutionizing tech trends. From smartphones to smartwatches, these innovative gadgets offer cutting-edge features and redefine connectivity for todays digital lifestyle</p>
        <Link to="/popular">  <button className="py-2  text-white  hover:text-yellow-400 duration-500 px-4 bg-black">Shop Now</button></Link>

        </div>
        <div className="about-images w-96 max-sm:w-60" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="100">
          <div className="img-11 flex items-center">
          <img src="https://img.mvideo.ru/Pdb/30012982b6.jpg" className=' w-3/5 border-4 m-2 border-black h-full' alt="" />
          <img src="https://i.pinimg.com/736x/7d/1c/09/7d1c09a5774509a05d9861478efe4129.jpg" className=' w-2/5 border-4 m-2 border-black h-full' alt="" />
          </div>
          <div className="img-22 flex items-center">
          <img src="https://specs-tech.com/wp-content/uploads/2022/08/iPhone-15-Pro-Max.jpg" className=' w-2/5 border-4 m-2 border-black h-full' alt="" />
          <img src="https://object.pscloud.io/cms/cms/Photo/img_0_95_631_1.jpg" className=' w-3/5 border-4 m-2 border-black h-full' alt="" />
          </div>
        </div>
      </div>

            <div className="popular-products mt-20 max-w-7xl mx-auto p-2">
              <div className="flex justify-between items-center">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-[700] border-l-4 border-orange-600 pl-4">Popular Products</h2>
             <Link to="/popular">
             <button className=" px-4 py-1 bg-transparent text-black hover:text-white mt-4 before:duration-300 before:transition-all relative before:absolute before:w-full before:h-full before:bg-black before:-z-10 before:top-0 before:bottom-0 before:-left-[100%] border-2 overflow-hidden hover:before:left-0 border-black ">View</button>
             </Link>
              </div>
              {popularloading ? (<Loader/>):(
                <div className="cards grid min-[900px]:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-6 mt-10">
                {popular?.slice(0,8).map((item,index)=>{
                  return(
                    <div key={index} className="card" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay={`${index*50}`}>
                    <Link to={`/detail/${item._id}`}><img src={item.images[0]} className="w-full aspect-square object-cover" alt="" /></Link>
                    <div className="content p-2">
                      <p className=" font-[350] max-sm:text-xs">{item.title.slice(0,20)}</p>
                      <div>
                      <Starr stars={item.rating}/>
                    </div>
                      <p>${item.price}</p>
                    </div>
                  </div>
                  )
                })}
                </div>
              )}
            </div>

            <div className="dicounted p-2 sm:p-4 mt-20 max-w-7xl mx-auto">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-[700] border-l-4 border-orange-600 pl-4">Discounted Products</h2>
             <Link to="/discounted">
             <button className=" px-4 py-1 bg-transparent text-black hover:text-white mt-4 before:duration-300 before:transition-all relative before:absolute before:w-full before:h-full before:bg-black before:-z-10 before:top-0 before:bottom-0 before:-left-[100%] border-2 overflow-hidden hover:before:left-0 border-black ">View</button>
             </Link>
              </div>
             {discloading ? (<Loader/>):(
               <div className="cards grid min-[900px]:grid-cols-4 sm:grid-cols-3 grid-cols-2 mt-10 gap-6">
               {discounted?.slice(0,4).map((item,index)=>{
                 return(
                   <div key={index} data-aos="fade-down" data-aos-duration="1000" data-aos-delay={`${index*100}`}>
                  <Link to={`/detail/${item._id}`}><img src={item.images[0]} className="w-full aspect-square object-cover" alt="" /></Link>
                     <div className=" p-2">
                       <p className=" font-[350] max-sm:text-xs">{item.title.slice(0,28)}</p>
                       <div>
                      <Starr stars={item.rating}/>
                    </div>
                       <p>{item.stock===0 ? (<span className="text-red-500">Out of stock {item.stock}</span>):item.stock<20 ? (<span className=" text-yellow-500">only left {item.stock}</span>):(<span className=" text-green-500">In Stock</span>)}</p>
                      <div className=" flex items-center gap-4">
                      <p className=" text-gray-400 line-through">${item.price}</p>
                      <p className=" text-black">${Math.ceil(item.price * (1 - item.discount / 100))}</p>
                      </div>
                     </div>
                   </div>
                 )
               })}
             </div>
             )}
            </div>

           <div className="m-2 min-[400px]:m-4" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="100">
           <div className="banner relative rounded-xl mt-24 bg-[url('https://i.pinimg.com/originals/b7/65/2b/b7652b6af63987101b6ed470e5227e6f.jpg')] bg-cover bg-center bg-no-repeat h-[450px] max-w-7xl mx-auto mb-10">
            <div className="content absolute top-[50%] translate-y-[-50%] left-[10%] translate-x-[-10%] max-[500px]:left-[50%] max-[500px]:translate-x-[-50%] w-[300px] min-[500px]:w-[400px]">
            <p className=" text-xl max-[500px]:text-lg font-[700] mb-4">Apple iPhone xs max</p>
            <p className=" text-4xl max-[500px]:text-3xl font-[750] mb-4">The wait is on: iphone xs max</p>
            <p className=" text-lg font-[400] max-[500px]:text-base">Last call for up to <span className=" text-2xl font-bold">10%</span> off!</p>
           <Link to="/discounted">
           <button className=" px-4 py-1 bg-transparent text-black hover:text-white mt-4 before:duration-300 before:transition-all relative before:absolute before:w-full before:h-full before:bg-black before:-z-10 before:top-0 before:bottom-0 before:-left-[100%] border-2 overflow-hidden hover:before:left-0 border-black ">Shop Now</button>
           </Link>
            </div>
            </div>
           </div>

           <div className="newsletter mt-10 mx-4" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="100">
           <div className="news-letter max-w-7xl mx-auto">
        <div className="relative rounded-xl overflow-hidden font-[sans-serif] before:absolute before:w-full before:h-full before:inset-0 before:bg-black before:opacity-40 before:z-10">
  <img src="https://www.craftedny.com/wp-content/uploads/2018/12/when-and-why-should-you-redesign-your-website.jpg" alt="Banner Image" className="absolute inset-0 w-full h-full object-cover bg-center object-bottom" />
  <div className="min-h-[300px] relative z-20 h-full max-w-4xl mx-auto flex flex-col justify-center items-center text-center px-4 py-2">
    <div className="max-w-3xl mx-auto text-center">
      <h3 className="text-white text-3xl max-md:text-2xl font-bold">Subscribe For Latest Trends & Offers</h3>
      <div className="max-w-lg mx-auto bg-gray-100 flex p-1 rounded-full text-left mt-4 border focus-within:border-gray-700">
        <input type="email" placeholder="Enter your email" className="w-full outline-none bg-transparent text-sm text-gray-800 px-4 py-3" />
        <button type="button" className="bg-gray-800 hover:bg-gray-700 transition-all text-white tracking-wide text-sm rounded-full px-6 py-3">Submit</button>
      </div>
    </div>
  </div>
</div>
</div>
           </div>
        </div>
    </div>
  )
}

export default Home