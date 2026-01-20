import React, { useState } from 'react'
import { FaLeaf } from "react-icons/fa6";
import { FaDrumstickBite } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa6";
import { TiMinus } from "react-icons/ti";
import { FaPlus } from "react-icons/fa";
import { IoCart } from "react-icons/io5";

function FoodCard({ data }) {
   const [quantity, setQuantity] = useState(0)
   const starRenders = ({ rating }) => {
      const stars = [];
      for (let i = 1; i <= 5; i++) {
         stars.push(
            (i <= rating) ? (<FaStar className='text-yellow-700' />) :
               (<FaRegStar className='text-yellow-700' />)
         )
      }
      return stars;
   }
   const handleIncrease = () => {
      setQuantity(quantity + 1);
   }
   const handleDecrease = () => {
      if (quantity > 0) {
         setQuantity(quantity - 1);
      }
   }

   return (
      <div className='min-width-[250px] border-2 rounded-2xl border-[#ff4d2d] flex flex-col
      bg-white shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 '>
         <div className='w-full relative h-[170px] flex justify-center items-center bg-white'>
            <div className='right-3 top-3 absolute bg-white rounded-full p-1 shadow'>
               {data.foodType == "veg" ? <FaLeaf className='text-lg text-green-700' />
                  : <FaDrumstickBite className='text-lg text-red-600' />}
            </div>
            <img src={data.image} className='w-full h-full object-cover transition-transform
            duration-300 hover:scale-105' alt="item-image" />
         </div>
         <div className='flex flex-col flex-1 p-4'>
            <h1 className='font-semibold text-gray-900 text-base truncate'>
               {data.name}
            </h1>
            <div className='flex items-center gap-1 mt-1'>
               {starRenders(data.rating?.average || 0)}
               <span className='text-sm text-gray-700'>{data.rating?.count}</span>
            </div>
            <div className='items-center flex justify-between mt-auto pt-3'>
               <span className='font-bold text-gray-800 text-lg mr-1'>{data.price}</span>
               <div className='flex items-center rounded-lg border overflow-hidden shadow-md'>
                  <button className='px-2 py-1 transition hover:bg-gray-200'
                     onClick={handleDecrease}>
                     <TiMinus size={12} />
                  </button>
                  <span className='text-gray-900 text-md'>{quantity}</span>
                  <button className='px-2 py-1 transition hover:bg-gray-100'
                     onClick={handleIncrease}>
                     <FaPlus size={12} />
                  </button>
                  <button className='bg-[#ff4d2d] text-white px-3 py-2 transition-colors'>
                     <IoCart size={16} />
                  </button>
               </div>
            </div>
         </div>
      </div>
   )
}

export default FoodCard