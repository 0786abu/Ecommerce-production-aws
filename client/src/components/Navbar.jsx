import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Badge from '@mui/material/Badge';
import { Dashboard, ExitToApp, FavoriteBorder, LocalShipping, Person, Search, ShoppingCart } from '@mui/icons-material';
import MenuIcon from '@mui/icons-material/Menu';
import { useEffect, useState } from 'react';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import { Link,useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {motion} from "framer-motion";
import { Logoutt, Single_User } from '../redux/action/userAction';
import { Fetch_Carts } from '../redux/action/cartAction';
import { Fetch_Favourites } from '../redux/action/favouriteAction';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  "@media (max-width: 768px)": {
    width:300
  },
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};


const Navbar = () => {
    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(!open);
    const [navbar, setNavbar] = useState(false);
    const [open1, setOpen1] =useState(false);
    const handleopen = () => setOpen1(true);
    const navigate = useNavigate();
    const handleClose = () => setOpen1(false);
    const [search, setSearch] = useState("");
    const location = useLocation()
    const {loading} = useSelector((state)=>state.Auth);
    const user = JSON.parse(localStorage.getItem('user'))
    const {carts} = useSelector((state)=>state.Cart);
    const {favourites} = useSelector((state)=>state.Favourite);
    const [drop, setDrop] = useState(false);
    const handledrop = () => setDrop(!drop);
    const dispatch = useDispatch();
    useEffect(()=>{
        document.addEventListener('scroll', ()=>{
            const scrollTop = window.scrollY;
            console.log(scrollTop)
            if(scrollTop > 100){
                setNavbar(true);
            }else{
                setNavbar(false);
            }
        })
    })
    const handlesearch = (e)=>{
        e.preventDefault();
        navigate(`/search/${search}`)
        setSearch("")
        handleClose();
    }
    const logout = ()=>{
        dispatch(Logoutt())
    }
    useEffect(()=>{
        dispatch(Fetch_Carts())
        dispatch(Fetch_Favourites())
        dispatch(Single_User())
    },[dispatch])
  return (
    <div>
        <div className="wrapper">
        <Modal
        open={open1}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
       <form action="" onSubmit={handlesearch}>
       <div className="bg-white flex px-4 py-3 border-b border-[#333] focus-within:border-blue-500 overflow-hidden max-w-md mx-auto font-[sans-serif]">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192.904 192.904" width="18px" className="fill-gray-600 mr-3">
          <path
            d="m190.707 180.101-47.078-47.077c11.702-14.072 18.752-32.142 18.752-51.831C162.381 36.423 125.959 0 81.191 0 36.422 0 0 36.423 0 81.193c0 44.767 36.422 81.187 81.191 81.187 19.688 0 37.759-7.049 51.831-18.751l47.079 47.078a7.474 7.474 0 0 0 5.303 2.197 7.498 7.498 0 0 0 5.303-12.803zM15 81.193C15 44.694 44.693 15 81.191 15c36.497 0 66.189 29.694 66.189 66.193 0 36.496-29.692 66.187-66.189 66.187C44.693 147.38 15 117.689 15 81.193z">
          </path>
        </svg>
        <input type="search" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search Something..." className="w-full outline-none text-sm" />
      </div>
       </form>
        </Box>
      </Modal>
            <nav className={`${location.pathname==="/verification" &&"hidden"} navbar h-20 flex z-50 ${navbar ? "bg-white shadow-md":""} ${(location.pathname==="/" || location.pathname==="/about" || location.pathname==="/profile" || location.pathname==="/contact" || location.pathname==="/popular" || location.pathname==="/discounted")?"fixed bg-transparent  top-0 left-0 right-0":""} justify-between items-center lg:px-20 md:px-10 px-4`}>
                <div className="logo">
                    <Link to="/"><img src="/images/logo.png" className=" max-md:w-[80%]" alt="" /></Link>
                </div>
                <div className={`menu z-50 max-md:absolute max-md:left-0 ${!open ? "max-md:h-0":"max-md:h-[500px]"} overflow-hidden ease-in-out transition-all duration-300 max-md:right-0 top-20`}>
                    <ul className=" flex items-center gap-4 max-md:gap-8 max-md:py-10 max-md:flex-col max-md:text-white max-md:bg-[black]">
                        <li onClick={handleOpen} className=" font-[500] text-lg hover:text-[#e0e0e0] before:duration-300 overflow-hidden relative before:absolute before:bottom-0 before:w-full before:h-0.5 before:bg-[#e0e0e0] before:-left-[100%] hover:before:left-0 transition-all"><Link to="/">Home</Link></li>
                        <li onClick={handleOpen} className=" font-[500] text-lg hover:text-[#e0e0e0] before:duration-300 overflow-hidden relative before:absolute before:bottom-0 before:w-full before:h-0.5 before:bg-[#e0e0e0] before:-left-[100%] hover:before:left-0 transition-all"><Link to="/shop">Shop</Link></li>
                        <li onClick={handleOpen} className=" font-[500] text-lg hover:text-[#e0e0e0] before:duration-300 overflow-hidden relative before:absolute before:bottom-0 before:w-full before:h-0.5 before:bg-[#e0e0e0] before:-left-[100%] hover:before:left-0 transition-all"><Link to="/about">About</Link></li>
                        <li onClick={handleOpen} className=" font-[500] text-lg hover:text-[#e0e0e0] before:duration-300 overflow-hidden relative before:absolute before:bottom-0 before:w-full before:h-0.5 before:bg-[#e0e0e0] before:-left-[100%] hover:before:left-0 transition-all"><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>
                <div className="icons">
                    <ul className=' flex items-center lg:gap-1 gap-0'>
                        <li>
                            <Search onClick={handleopen} sx={{fontSize:"30px",cursor:"pointer",":hover":{color:"yellow",transition:"0.2s"}}}/>
                        </li>
                       {user ? ( <li><Link to="/cart"><Badge badgeContent={carts?.length} color="secondary">
                                       <ShoppingCart sx={{fontSize:"28px"}}/>
                                       </Badge></Link>
                        </li>):""}
                        {user ? (<li><Link to="/favourites"><Badge badgeContent={favourites?.length} color="secondary">
                                       <FavoriteBorder sx={{fontSize:"28px"}}/>
                                       </Badge></Link>
                        </li>):""}
                        {user?.isVerified===true ? (
                            <div className=' relative'>
                                <img src={user?.profile} onClick={handledrop} className=' max-h-10 max-w-10 md:w-12 md:h-12 rounded-full object-cover' alt={user?.name}/>
                                <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={drop ? { opacity: 1, scale: 1,x:-120,y:-10 } : { opacity: 0, scale: 0.95,x:-120,y:-40 }}
                transition={{ duration: 0.2 }}
                className={`z-50 bg-white absolute top-12 w-[150px] min-h-[150px] flex justify-start items-center border rounded-lg shadow-lg ${
                    drop ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
            >
                <ul className="flex flex-col space-y-2 p-2">
                  {user?.role==="admin"?( <li onClick={handledrop} className="cursor-pointer hover:text-indigo-600"><Dashboard sx={{marginRight:"2px",fontSize:"25px"}}/><Link to="/admin/dashboard">Dashboard</Link></li>):(
                      <li onClick={handledrop} className="cursor-pointer hover:text-indigo-600"><Person sx={{marginRight:"2px",fontSize:"25px"}}/><Link to="/profile">Profile</Link></li>
                  )}
                    <li onClick={handledrop} className="cursor-pointer hover:text-indigo-600"><LocalShipping sx={{marginRight:"2px",fontSize:"25px"}}/><Link to="/myorders">orders</Link></li>
                    <li className="cursor-pointer hover:text-indigo-600" onClick={logout}><ExitToApp sx={{marginRight:"2px",fontSize:"25px"}}/>{loading ? "Loading...":"Logout"}</li>
                </ul>
            </motion.div>
                            </div>
                        ):(
                            <li><Link to="/login"><AccountCircleIcon sx={{fontSize:"32px"}}/></Link></li>
                        )}
                        <li onClick={handleOpen} className=' md:hidden'>{open ? (<HighlightOffIcon sx={{fontSize:"28px"}} />):(<MenuIcon sx={{fontSize:"28px"}} />)}
                        </li>
                    </ul>
                </div>
            </nav>
        </div>
    </div>
  )
}

export default Navbar