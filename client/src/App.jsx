import { Route, Routes, useLocation } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./components/Home"
import Shop from "./components/Shop"
import Footer from "./components/Footer"
import About from "./components/About"
import Detail from "./components/Detail"
import Scroll from "./components/Scroll"
import ToastViewport from "./components/toast/ToastViewport"
import Register from "./screen/Register"
import Login from "./screen/Login"
import Profile from "./screen/Profile"
import ShoppingCart from "./components/ShoppingCart"
import Favourites from "./components/Favourites"
import Contact from "./components/Contact"
import Confirm_Order from "./screen/Confirm_Order"
import Payment from "./screen/Payment"
import { lazy, Suspense, useEffect, useState } from "react"
import axios from "axios"
import { Elements } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"
import MyOrders from "./components/MyOrders"
import Success from "./screen/Success"
import OTPVerify from "./screen/OTP_Verify"
import AllProducts from "./admin/AllProducts"
import AddProduct from "./admin/AddProduct"
import Update_Product from "./admin/Update_Product"
import AllUsers from "./admin/AllUsers"
import AllOrdres from "./admin/AllOrders"
import OrderDeatil from "./admin/OrderDeatil"
import UserRouter from "./screen/UserRouter"
import AdminRouter from "./screen/AdminRouter"
import Contacts from "./admin/Contacts"
import Reviews from "./components/Reviews"
import Search from "./components/Search"
import Popular from "./components/Popular"
import Discounted from "./components/Discounted"
import Aos from "aos"
const Dashboard = lazy(() => import("./admin/Dashboard"))
const App = () => {
  const [apikey, setApikey] = useState("");
  const location = useLocation(); 
  
  const hideNavbarRoutes = ["/admin/dashboard","/admin/dashboard/products","/admin/dashboard/addproduct","/admin/dashboard/allusers","/admin/dashboard/allorders","/admin/dashboard/contacts"];
  const dynamicRoutePatterns = [
    /^\/admin\/dashboard\/update\/.+$/,
    /^\/admin\/dashboard\/orderdetail\/.+$/,
    /^\/admin\/dashboard\/update_side\/.+$/,
    /^\/admin\/dashboard\/update_desert\/.+$/,
    /^\/admin\/dashboard\/update_order\/.+$/,
    /^\/admin\/dashboard\/singleuser\/.+$/,
  ];
  const shouldShowNavbar = !(
    hideNavbarRoutes.includes(location.pathname) ||
    dynamicRoutePatterns.some((pattern) => pattern.test(location.pathname))
  );

  async function apikeyy() {
    const {data} = await axios.get("http://localhost:4800/payment/apikey",{
      withCredentials: true
    });
    setApikey(data.api_key);
  }
  useEffect(()=>{
    apikeyy();
  },[])

  useEffect(()=>{
    Aos.init({duration:1000})
  },[])
  return (
    <div>
      <Scroll/>
     {shouldShowNavbar &&  <Navbar/>}
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/shop" element={<Shop/>}></Route>
        <Route path="/detail/:id" element={<Detail/>}></Route>
        <Route path="/about" element={<About/>}></Route>
        <Route path="/register" element={<Register/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/slider" element={<Reviews/>}></Route>
        <Route path="/search/:search" element={<Search/>}></Route>
        <Route path="/contact" element={<Contact/>}></Route>
        <Route path="/popular" element={<Popular/>}></Route>
        <Route path="/discounted" element={<Discounted/>}></Route>
        <Route element={<UserRouter/>}>
        <Route path="/favourites" element={<Favourites/>}></Route>
        <Route path="/profile" element={<Profile/>}></Route>
        <Route path="/cart" element={<ShoppingCart/>}></Route>
        <Route path="/myorders" element={<MyOrders/>}></Route>
        <Route path="/confirm" element={<Confirm_Order/>}></Route>
        </Route>
        <Route path="/verification" element={<OTPVerify/>}></Route>
        <Route path="/success" element={<Success/>}></Route>
        <Route path="/payment" element={
          apikey && (
            <Elements stripe={loadStripe(apikey)}>
              <Payment/>
            </Elements>
          )
        }></Route>

        {/* admin Route */}
       <Route element={<AdminRouter/>}>
       <Route path="/admin/dashboard" element={<Suspense fallback={<div className="min-h-screen bg-[#f8faf8]" />}><Dashboard/></Suspense>}></Route>
        <Route path="/admin/dashboard/products" element={<AllProducts/>}></Route>
        <Route path="/admin/dashboard/addproduct" element={<AddProduct/>}></Route>
        <Route path="/admin/dashboard/update/:id" element={<Update_Product/>}></Route>
        <Route path="/admin/dashboard/allusers" element={<AllUsers/>}></Route>
        <Route path="/admin/dashboard/allorders" element={<AllOrdres/>}></Route>
        <Route path="/admin/dashboard/orderdetail/:id" element={<OrderDeatil/>}></Route>
        <Route path="/admin/dashboard/contacts" element={<Contacts/>}></Route>
       </Route>
      </Routes>
     {shouldShowNavbar &&  <Footer/>}
      <ToastViewport />
    </div>
  )
}

export default App
