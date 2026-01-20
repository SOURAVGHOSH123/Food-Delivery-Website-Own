import React from 'react'

function CategoryCard({ image, name }) {
   return (
      <div className='w-[120px] h-[120px] md:w-[180px] md:h-[180px] rounded-2xl
      border-2 shrink-0 overflow-hidden border-[#ff4d2d] shadow-xl bg-white
       shadow-gray-200 hover:shadow-lg transition-shadow relative'>
         <img src={image} alt="" className='w-full h-full object-cover transform
         transition-transform hover:scale-110 duratiion-300'/>
         <div className='absolute bottom-0 w-full left-0 px-3 py-2 bg-[#ffff96] shadow
         text-sm text-center font-medium bg-opacity-95 rounded-t-xl text-gray-800 backdrop-blur'>
            {name}
         </div>
      </div>
   )
}

export default CategoryCard;