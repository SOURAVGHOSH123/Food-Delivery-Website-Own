import React, { useState } from 'react'
import { FaLocationDot } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import { BsCart4 } from "react-icons/bs";
import { useSelector } from 'react-redux';
import { RxCross1 } from "react-icons/rx";
import { serverUrl } from '../App'
import { linkWithCredential } from 'firebase/auth';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';
import axios from 'axios';
import { FaPlus } from "react-icons/fa6";
import { LuReceipt } from "react-icons/lu";
import { useNavigate } from 'react-router-dom';

function Nav() {
   const { userData, currentCity } = useSelector(state => state.user)
   const { myShopData } = useSelector(state => state.owner)
   const [showInfo, setShowInfo] = useState(false)
   const [showSearch, setShowSearch] = useState(false)
   const dispatch = useDispatch()
   const navigate = useNavigate()

   const handleLogOut = async () => {
      try {
         const response = await axios.get(`${serverUrl}/api/auth/signout`,
            { withCredentials: true })
         dispatch(setUserData(null))
      } catch (error) {
         console.log(error)
      }
   }

   return (
      <div className='flex w-full h-[80px] items-center justify-between overflow-visible
         px-[20px] gap-[30px] md:justify-center fixed top-0 bg-[#fff9f6] z-[9999]'>

         {showSearch && userData.role == "user" &&
            <div className='flex fixed w-[90%] top-[80px] left-[5%] shadow-xl items-center 
            rounded-lg h-[80px] gap-[20px] bg-white md:hidden'>
               <div className='flex w-[30%] items-center gap-[10px] overflow-hidden px-[10px]
               border-r-[2px] border-gray-400'>
                  <FaLocationDot size={25} className='text-[#ff4d2d]' />
                  <div className='w-[80%] text-gray-900 truncate'>{currentCity}</div>
               </div>
               <div className='flex items-center w-[80%] gap-[10px]'>
                  <FaSearch size={25} className='text-[#ff4d2d]' />
                  <input type="text" placeholder='search the delicious food..'
                     className='w-full outline-0 text-gray-800 px-[10px]' />
               </div>
            </div>
         }

         <h1 className='text-3xl font-bold mb-4 text-[#ff4d2d]'>Foodies</h1>
         {userData.role == "user" &&
            <div className='md:flex lg:w-[40%] md:w-[60%] shadow-xl items-center 
               rounded-lg h-[70px] gap-[20px] bg-white hidden'>
               <div className='flex w-[30%] items-center gap-[10px] overflow-hidden px-[10px]
               border-r-[2px] border-gray-400'>
                  <FaLocationDot size={25} className='text-[#ff4d2d]' />
                  <div className='w-[80%] text-gray-900 truncate'>{currentCity}</div>
               </div>
               <div className='flex items-center w-[80%] gap-[10px]'>
                  <FaSearch size={25} className='text-[#ff4d2d]' />
                  <input type="text" placeholder='search the delicious food..'
                     className='w-full outline-0 text-gray-800 px-[10px]' />
               </div>
            </div>
         }
         <div className='flex items-center gap-4'>
            {userData.role == "user" &&
               (showSearch ?
                  <RxCross1 size={25} className='text-[#ff4d2d] md:hidden'
                     onClick={() => setShowSearch(false)} /> :
                  <FaSearch size={25} className='text-[#ff4d2d] md:hidden'
                     onClick={() => setShowSearch(true)} />
               )
            }
            {userData.role == "owner" ? <>
               {myShopData && <>
                  <button className='hidden md:flex items-center gap-1 p-2 cursor-pointer rounded-full
               bg-[#ff4d2d]/10  text-[#ff4d2d]' onClick={() => navigate("/add-item")}>
                     <FaPlus size={20} />
                     <span>add food item</span>
                  </button>
                  <button className='md:hidden flex items-center gap-1 p-2 cursor-pointer rounded-full
               bg-[#ff4d2d]/10  text-[#ff4d2d]'>
                     <FaPlus size={20} onClick={() => navigate("/add-item")} />
                  </button>
               </>
               }
               <div className='hidden md:flex items-center px-3 py-1 cursor-pointer gap-2 relative
                rounded-lg bg-[#ff4d2d]/10  text-[#ff4d2d] font-medium'>
                  <LuReceipt size={20} />
                  <span>My Order</span>
                  <span className='absolute right-[-9px] top-[-12px] text-xs font-bold text-white
                  bg-[#ff4d2d] rounded-full px-[6px] py-[1px]'>0</span>
               </div>
               <div className='md:hidden flex items-center px-3 py-1 cursor-pointer gap-2 relative
                rounded-lg bg-[#ff4d2d]/10  text-[#ff4d2d] font-medium'>
                  <LuReceipt size={20} />
                  <span className='absolute right-[-9px] top-[-12px] text-xs font-bold text-white
                  bg-[#ff4d2d] rounded-full px-[6px] py-[1px]'>0</span>
               </div>
            </> :
               <>
                  <div className='relative cursor-pointer'>
                     <BsCart4 size={25} className='text-[#ff4d2d]' />
                     <span className='absolute right-[-9px] top-[-12px] text-[#ff4d2d]'>0</span>
                  </div>
                  <button className='hidden md:block px-3 py-1 rounded-lg bg-[#ff4d2d]/10 
                     text-sm font-medium text-[#ff4d2d]'>
                     My Order
                  </button>
               </>
            }


            <div className='w-[40px] h-[40px] rounded-full bg-[#ff4d2d] items-center justify-center
            flex text-white text-3xl shadow-xl font-semibold cursor-pointer'
               onClick={() => setShowInfo(prev => !prev)}>
               {userData?.fullname.slice(0, 1)}
            </div>
            {showInfo &&
               <div className='fixed top-[80px] right-[10px] md:right-[8%] lg:right-[20%] w-[180px] shadow-2xl
               bg-white flex flex-col rounded-xl gap-[10px] z-[9999] p-[20px]'>
                  <div className='text-[17px] font-semibold'>{userData.fullname}</div>
                  {userData.role == "user" &&
                     <div className='md:hidden font-semibold text-[#ff4d2d] cursor-pointer'>My Orders</div>
                  }
                  <div className='font-semibold text-[#ff4d2d] cursor-pointer'
                     onClick={handleLogOut}>Log Out</div>
               </div>
            }
         </div>
      </div >
   )
}

export default Nav