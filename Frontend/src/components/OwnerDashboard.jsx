import React from 'react'
import Nav from './Nav'
import { useSelector } from 'react-redux'
import { FaUtensils } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { FaPen } from "react-icons/fa";
import OwnerItemCard from './OwnerItemCard';

function OwnerDashboard() {
   const navigate = useNavigate()
   const { myShopData } = useSelector(state => state.owner)
   console.log({ myShopData })
   return (
      <div className='flex flex-col items-center w-screen bg-[#fff9f6] min-h-screen'>
         <Nav />
         {!myShopData &&
            <div className='flex justify-center items-center p-4 sm:p-6'>
               <div className='w-full max-w-md bg-white shadow-lg rounded-2xl
               sm:p-6 border border-gray-200 hover:shadow-xl transition-shadow duration-300'>
                  <div className='flex flex-col items-center text-center'>
                     <FaUtensils className='w-16 h-16 sm:w-20 sm:h-20 text-[#ff4d2d] mb-4' />
                     <h2 className='text-xl sm:text-2xl mb-2 font-bold text-gray-800'>
                        Add Your Resturent
                     </h2>
                     <p className="text-gray-600 text-sm sm:text-base mb-4">
                        Join our food delivery platform and reach thousands of hungry customers every day.
                     </p>
                     <button className='bg-[#ff4d2d] px-5 sm:px-5 rounded-full font-medium text-white
                     py-2 shadow-md transition-colors duration-200 hover:bg-orange-600'
                        onClick={() => navigate('/create-edit-shop')}>
                        Get Started
                     </button>
                  </div>
               </div>
            </div>
         }

         {myShopData &&
            <div className='w-full flex flex-col items-center gap-6 px-4 sm:px-6 '>
               <h2 className='text-gray-800 text-2xl sm:text-3xl items-center gap-3 
                  text-center mt-8 flex'>
                  <FaUtensils className='w-14 h-14 text-[#ff4d2d]' />
                  Welcome to {myShopData.name}
               </h2>
               <div className='bg-white shadow-lg rounded-xl overflow-hidden border
                border-orange-200 hover:shadow-2xl transition-all w-full max-w-2xl 
                duration-200 relative'>
                  <div className='absolute top-4 right-4 text-white bg-[#ff4d2d] rounded-full p-2
                  shadow-md transitions-colors hover:bg-orange-600 '>
                     <FaPen size={20} className='cursor-pointer' onClick={() => navigate('/create-edit-shop')} />
                  </div>
                  <img src={myShopData.image} alt={myShopData.name}
                     className='w-full h-48 sm:h-64 object-cover' />
                  <div className='p-4 sm:p-6'>
                     <h1 className='text-xl sm:text-2xl font-bold text-gray-800 mb-2'>{myShopData.name}</h1>
                     <p className='text-gray-500'>{myShopData.city}, {myShopData.state}</p>
                     <p className='text-gray-500 mb-4'>{myShopData.address}</p>
                  </div>
               </div>

            </div>
         }

         {myShopData.items.length == 0 &&
            <div className='flex justify-center items-center p-4 sm:p-6'>
               <div className='w-full max-w-md bg-white shadow-lg rounded-2xl
               sm:p-6 border border-gray-200 hover:shadow-xl transition-shadow duration-300'>
                  <div className='flex flex-col items-center text-center'>
                     <FaUtensils className='w-16 h-16 sm:w-20 sm:h-20 text-[#ff4d2d] mb-4' />
                     <h2 className='text-xl sm:text-2xl mb-2 font-bold text-gray-800'>
                        Add Your items
                     </h2>
                     <p className="text-gray-600 text-sm sm:text-base mb-4">
                        Shares your delicious creations with our customers by adding them into menu.
                     </p>
                     <button className='bg-[#ff4d2d] px-5 sm:px-5 rounded-full font-medium text-white
                     py-2 shadow-md transition-colors duration-200 hover:bg-orange-600'
                        onClick={() => navigate('/add-item')}>
                        Add Food
                     </button>
                  </div>
               </div>
            </div>
         }

         {myShopData.items.length > 0 &&
            <div className='w-full max-w-2xl items-center gap-4 flex flex-col m-4 p-4'>
               {myShopData.items.map((item, index) => (
                  <OwnerItemCard data={item} key={index} />
               ))}
            </div>
         }
      </div>
   )
}

export default OwnerDashboard