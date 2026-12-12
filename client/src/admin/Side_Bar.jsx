import DashboardIcon from '@mui/icons-material/Dashboard';
// import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
// import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import Groups2Icon from '@mui/icons-material/Groups2';
// import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import { useState } from "react";
import { Link } from "react-router-dom";
import WorkIcon from '@mui/icons-material/Work';
import { Close, LocalShipping } from '@mui/icons-material';
import { ContactIcon } from 'lucide-react';

// eslint-disable-next-line react/prop-types
const Side_Bar = ({ side, setSide }) => {
    const [isactive, setIsactive] = useState(0)
    const [isopentoggle, setIsopentoggle] = useState(false)
    const isopen = (ind)=>{
        setIsactive(ind)
        setIsopentoggle(!isopentoggle)
    }
  return (
    <div>
        <div id="sidebar-wrapper" className={`${side ? "open":""}`}>
            <div className="sidebar">
            <div className="close-icon min-[950px]:hidden flex justify-start ml-4  mt-4">
             <Close onClick={()=>setSide(false)}/>
            </div>
            <ul className=" px-2 py-10 text-white">
                <li id="cc" className={`flex justify-between p-2 rounded-lg my-4 ${isactive===0 ? "activ" : ""}`} onClick={()=>isopen(0)}>
                  <Link to='/admin/dashboard'>
                  <div className=" flex justify-center space-x-2">
                        <DashboardIcon/> <p className=" cursor-pointer">DashBoard</p>
                    </div>
                  </Link>
                    {/* <div className="arrow">
                        <KeyboardArrowRightIcon/>
                    </div> */}
                </li>
                <li className=" my-4">
                   <div id="cc" className={`flex justify-between p-2 rounded-lg ${isactive===1 ? "activ" : ""}`} onClick={()=>isopen(1)}>
                   <div className=" flex justify-center  space-x-2">
                        <WorkIcon/> <p className=" cursor-pointer">Product</p>
                    </div>
                    <div className="arrow">
                        {/* {isopentoggle && isactive===1 ? <KeyboardArrowDownIcon/> : <KeyboardArrowRightIcon/>} */}
                        <i className={ `fa-solid fa-chevron-up ${isopentoggle&&isactive===1 ? " rotate-180 duration-300":"rotate-90 duration-500"}`}></i>
                    </div>
                   </div>
                    <div className={`submenu-wrapper ${isactive===1 && isopentoggle===true ? "colaps":"colapsd"}`}>
                        <ul className="submenu text-start pl-8 border-l-2 mt-2">
                        <li className="my-2"><Link to="/admin/dashboard/products">Products</Link></li>
                        <li className="my-2"><Link to="/admin/dashboard/addproduct">Add Product</Link></li>
                        </ul>
                    </div>
                </li>
                <li className=" my-4">
                   <div id="cc" className={`flex justify-between p-2 rounded-lg ${isactive===2 ? "activ" : ""}`} onClick={()=>isopen(2)}>
                   <div className=" flex justify-center  space-x-2">
                        <Groups2Icon/> <p className=" cursor-pointer">Users</p>
                    </div>
                    <div className="arrow">
                    {/* {isopentoggle && isactive===2 ? <KeyboardArrowDownIcon/> : <KeyboardArrowRightIcon/>} */}
                    <i className={ `fa-solid fa-chevron-up ${isopentoggle&&isactive===2 ? " rotate-180 duration-300":"rotate-90 duration-500"}`}></i>
                    </div>
                   </div>
                    <div className={`submenu-wrapper ${isactive===2 && isopentoggle===true ? "colaps":"colapsd"}`}>
                        <ul className="submenu text-start pl-8 border-l-2 mt-2">
                        <li className="my-2"><Link to="/admin/dashboard/allusers">All Users</Link></li>
                        </ul>
                    </div>
                </li>
                <li className=" my-4">
                   <div id="cc" className={`flex justify-between p-2 rounded-lg ${isactive===3 ? "activ" : ""}`} onClick={()=>isopen(3)}>
                   <div className=" flex justify-center  space-x-2">
                        <LocalShipping/> <p className=" cursor-pointer">Orders</p>
                    </div>
                    <div className="arrow">
                    {/* {isopentoggle && isactive===3 ? <KeyboardArrowDownIcon/> : <KeyboardArrowRightIcon/>} */}
                    <i className={ `fa-solid fa-chevron-up ${isopentoggle&&isactive===3 ? " rotate-180 duration-300":"rotate-90 duration-500"}`}></i>
                    </div>
                   </div>
                    <div className={`submenu-wrapper ${isactive===3 && isopentoggle===true ? "colaps":"colapsd"}`}>
                        <ul className="submenu text-start pl-8 border-l-2 mt-2">
                        <li className="my-2"><Link to="/admin/dashboard/allorders">All_Orders</Link></li>
                        </ul>
                    </div>
                </li>
                <li id="cc" className={`flex justify-between p-2 rounded-lg my-4 ${isactive===0 ? "activ" : ""}`} onClick={()=>isopen(0)}>
                  <Link to='/admin/dashboard/contacts'>
                  <div className=" flex justify-center space-x-2">
                        <ContactIcon/> <p className=" cursor-pointer">Contacts</p>
                    </div>
                  </Link>
                    {/* <div className="arrow">
                        <KeyboardArrowRightIcon/>
                    </div> */}
                </li>

            </ul>
            </div>
        </div>
    </div>
  )
}

export default Side_Bar