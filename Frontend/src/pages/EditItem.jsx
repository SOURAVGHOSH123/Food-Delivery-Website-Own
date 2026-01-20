import React, { useEffect, useRef, useState } from 'react'
import { IoArrowBack } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { FaUtensils } from "react-icons/fa";
import Input from '../components/Input'
import Button from '../components/Button'
import { serverUrl } from '../App';
import { setMyShopData } from '../redux/ownerSlice';
import axios from 'axios';
import { ClipLoader } from 'react-spinners';

function EditItem() {
   const [loading, setLoading] = useState(false)
   const navigate = useNavigate()
   const { myShopData } = useSelector(state => state.owner)
   const { itemId } = useParams()
   const [currentItem, setCurrentItem] = useState(null)
   const [name, setName] = useState("")
   const [price, setPrice] = useState(0)
   const [frontendImage, setFrontendImage] = useState("")
   const [backendImage, setBackendImage] = useState(null)
   const [category, setcategory] = useState("")
   const [foodType, setFoodType] = useState("veg")

   const categories = ["Snacks",
      "Main Corse",
      "Deserts",
      "Pizza",
      "Burger",
      "Sandwich",
      "South Indians",
      "North Indians",
      "Chinese",
      "Fast Foods",
      "Cake",
      "others"]
   const itemTypes = ["veg", "non veg"]
   const dispatch = useDispatch()
   // const imageRef = useRef()
   const handleImage = (e) => {
      const file = e.target.files[0];
      setBackendImage(file)
      setFrontendImage(URL.createObjectURL(file))
   }
   const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true)
      try {
         const formData = new FormData()
         formData.append("name", name)
         formData.append("price", price)
         formData.append("categories", category)
         formData.append("foodType", foodType)

         if (backendImage) {
            formData.append("image", backendImage)
         }
         const result = await axios.post(`${serverUrl}/api/item/edit-item/${itemId}`,
            formData, { withCredentials: true }
         )
         dispatch(setMyShopData(result.data))
         setLoading(false)
         navigate("/")
         // console.log(result.data)
         // setName(myShopData?.name || "")
         // setBackendImage(null)
      } catch (error) {
         console.log(error);
         setLoading(false)
      }
   }

   useEffect(() => {
      const handleGetItemById = async () => {
         try {
            const result = await axios.get(`${serverUrl}/api/item/get-by-id/${itemId}`,
               { withCredentials: true }
            )
            setCurrentItem(result.data);
         } catch (error) {
            console.log(error)
         }
      }
      handleGetItemById()
   }, [itemId])

   useEffect(() => {
      setName(currentItem?.name || "")
      setPrice(currentItem?.price || 0)
      setFrontendImage(currentItem?.image || "")
      setcategory(currentItem?.categories || "")
      setFoodType(currentItem?.foodType || "veg")
   }, [currentItem])
   return (
      <div className='flex flex-col justify-center items-center
       bg-gradient-to-br from-orange-50 relative to-white min-h-screen'>
         <div className='absolute top-[20px] left-[20px] mb-[10px] z-[10]'>
            <IoArrowBack size={35} className='text-[#ff4d2d]'
               onClick={() => navigate('/')} />
         </div>

         <div className='w-full max-w-lg bg-white shadow-xl rounded-2xl p-8 
            border border-orange-200'>
            <div className='flex flex-col items-center mb-6'>
               <div className='bg-orange-200 p-4 rounded-full mb-4'>
                  <FaUtensils size={25} className='text-[#ff4d2d]' />
               </div>
               <div className='text-3xl font-extrabold text-gray-800'>
                  Edit Item
               </div>
            </div>
            <form>
               <Input
                  type="text"
                  label="Name: "
                  className="focus:ring-2 focus:ring-orange-400"
                  placeholder="Enter your item Name"
                  onChange={(e) => setName(e.target.value)}
                  value={name}
               />
               <div>
                  <Input
                     type="file"
                     accept="image/*"
                     label="Shop Image: "
                     className="focus:ring-2 focus:ring-orange-400"
                     onChange={handleImage}
                  />
                  {frontendImage &&
                     <div className='mt-4'>
                        <img src={frontendImage} alt="" className='w-full h-48 rounded-lg
                     object-cover border'/>
                     </div>
                  }
               </div>
               <Input
                  type="number"
                  label="Price: "
                  className="focus:ring-2 focus:ring-orange-400"
                  placeholder="Enter your price"
                  onChange={(e) => setPrice(e.target.value)}
                  value={price}
               />

               {/* category of items */}
               <div className='w-full mb-4'>
                  <label htmlFor="cateogry"
                     className='block text-gray-800 font-medium mb-1 ml-1 pl-1 text-md'>
                     Select Category</label>
                  <select className='w-full px-3 py-2 text-block rounded-lg duration-200
                     focus:border-orange-400 outline-none focus:outline-none focus:ring-2
                     focus:ring-orange-400 border' name="category" id="category"
                     onChange={(e) => setcategory(e.target.value)}
                     value={category}>
                     <option value="" className='hidden'>Select Category</option>
                     {categories.map((category) => (
                        <option key={category} value={category}>{category}</option>
                     ))}
                  </select>
               </div>
               {/* item types */}
               <div className='w-full mb-4'>
                  <label htmlFor="cateogry"
                     className='block text-gray-800 font-medium mb-1 ml-1 pl-1 text-md'>
                     Select item type</label>
                  <select className='w-full px-3 py-2 text-block rounded-lg duration-200
                     focus:border-orange-400 outline-none focus:outline-none focus:ring-2
                     focus:ring-orange-400 border' name="category" id="category"
                     onChange={(e) => setFoodType(e.target.value)}
                     value={foodType}>
                     {itemTypes.map((foodType) => (
                        <option key={foodType} value={foodType}>{foodType}</option>
                     ))}
                  </select>
               </div>
               <Button
                  type="submit"
                  onClick={handleSubmit}
                  className={`mt-4 w-full font-semibold border justify-center gap-2 items-center
                  shadow-md transition-all duration-200 hover:bg-orange-600 cursor-pointer
                  hover:shadow-lg`} disabled={loading}>
                  {loading ? <ClipLoader size={20} color='white' /> : "Save"}
               </Button>
            </form>
         </div >
      </div >
   )
}

export default EditItem;