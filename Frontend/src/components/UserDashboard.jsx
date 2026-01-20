import React, { useEffect, useRef, useState } from 'react'
import Nav from "./Nav"
import { categories } from '../category.js'
import CategoryCard from './CategoryCard'
import { FaCircleChevronLeft } from "react-icons/fa6";
import { FaCircleChevronRight } from "react-icons/fa6";
import { useSelector } from 'react-redux';
import FoodCard from './FoodCard.jsx';

function UserDashboard() {
   const cateScrollRef = useRef()
   const shopScrollRef = useRef()
   const { currentCity, shopsInMyCity, itemsInMyCity } = useSelector(state => state.user)
   const [showLeftCateButton, setShowLeftCateButton] = useState(false)
   const [showRightCateButton, setShowRightCateButton] = useState(false)
   const [showLeftShopButton, setShowLeftShopButton] = useState(false)
   const [showRightShopButton, setShowRightShopButton] = useState(false)

   const updateButton = (ref, setLeftButton, sstRightButton) => {
      const element = ref.current;
      if (element) {
         // console.log("Scroll Width", element.scrollWidth);
         // console.log("Client Width", element.clientWidth);
         // console.log("Scroll Left", element.scrollLeft);
         setLeftButton(element.scrollLeft > 0);
         sstRightButton(element.scrollLeft + element.clientWidth < element.scrollWidth);
      }
   }

   const scrollHandler = (ref, direction) => {
      if (ref.current) {
         ref.current.scrollBy({
            left: direction == "left" ? -200 : 200,
            behavior: "smooth",
         })
      }
   }

   useEffect(() => {
      updateButton(cateScrollRef, setShowLeftCateButton, setShowRightCateButton)
      updateButton(shopScrollRef, setShowLeftShopButton, setShowRightShopButton)
      if (cateScrollRef.current) {
         cateScrollRef.current.addEventListener("scroll", () => {
            updateButton(cateScrollRef, setShowLeftCateButton, setShowRightCateButton)
         })
      }
      if (shopScrollRef.current) {
         shopScrollRef.current.addEventListener("scroll", () => {
            updateButton(shopScrollRef, setShowLeftShopButton, setShowRightShopButton)
         })
      }
      // return () => {
      //    cateScrollRef.current.removeEventListener("scroll", () => {
      //       updateButton(cateScrollRef, setShowLeftCateButton, setShowRightCateButton)
      //    })
      //    shopScrollRef.current.removeEventListener("scroll", () => {
      //       updateButton(shopScrollRef, setShowLeftShopButton, setShowRightShopButton)
      //    })
      // }
   }, [categories])

   return (
      <div className='flex flex-col items-center p-[100px] w-[100vw]
      bg-[#fff9f6] min-h-[100vh]'>
         <Nav />

         {/* Category scroll bar */}
         <div className='w-full max-w-6xl flex flex-col gap-4 p-[10px] items-start'>
            <h1 className='text-gray text-2xl sm:text-3xl'>Inspiration for your first order</h1>
            <div className='w-full relative p-1'>
               {showLeftCateButton &&
                  <button className='absolute left-0 top-1/2 -translate-y-1/2 bg-[#ff4d2d]
               text-white p-2 rounded-full shadow-lg z-10 hover:bg-[#e64528] cursor-pointer'
                     onClick={() => scrollHandler(cateScrollRef, "left")}>
                     <FaCircleChevronLeft size={30} />
                  </button>
               }

               <div className='w-full flex overflow-x-auto gap-4 pb-2' ref={cateScrollRef}>
                  {categories.map((cate, index) => (
                     <CategoryCard name={cate.category} image={cate.image} key={index} />
                  ))}
               </div>
               {showRightCateButton &&
                  <button className='absolute right-0 top-1/2 -translate-y-1/2 bg-[#ff4d2d]
               text-white p-2 rounded-full shadow-lg z-10 hover:bg-[#e64528] cursor-pointer'
                     onClick={() => scrollHandler(cateScrollRef, "right")}>
                     <FaCircleChevronRight size={30} />
                  </button>
               }
            </div>
         </div>

         {/* Shops In city */}
         <div className='w-full max-w-6xl flex flex-col gap-4 p-[10px] items-start'>
            <h1 className='text-gray text-2xl sm:text-3xl'>Best Shop In {currentCity}</h1>
            <div className='w-full relative p-1'>
               {showLeftShopButton &&
                  <button className='absolute left-0 top-1/2 -translate-y-1/2 bg-[#ff4d2d]
               text-white p-2 rounded-full shadow-lg z-10 hover:bg-[#e64528] cursor-pointer'
                     onClick={() => scrollHandler(shopScrollRef, "left")}>
                     <FaCircleChevronLeft size={30} />
                  </button>
               }

               <div className='w-full flex overflow-x-auto gap-4 pb-2' ref={shopScrollRef}>
                  {shopsInMyCity?.map((shop, index) => (
                     <CategoryCard name={shop.name} image={shop.image} key={index} />
                  ))}
               </div>
               {showRightShopButton &&
                  <button className='absolute right-0 top-1/2 -translate-y-1/2 bg-[#ff4d2d]
               text-white p-2 rounded-full shadow-lg z-10 hover:bg-[#e64528] cursor-pointer'
                     onClick={() => scrollHandler(shopScrollRef, "right")}>
                     <FaCircleChevronRight size={30} />
                  </button>
               }
            </div>
         </div>

         {/* Shop Items */}
         <div className='w-full max-w-6xl flex flex-col gap-4 p-[10px] items-start'>
            <h1 className='text-gray text-2xl sm:text-3xl'>Suggested Food Items</h1>
            <div className='w-full h-auto flex flex-wrap gap-[20px] justify-center'>
               {itemsInMyCity?.map((item, index) => (
                  <FoodCard data={item} key={index} />
               ))}
            </div>
         </div>
      </div>
   )
}

export default UserDashboard