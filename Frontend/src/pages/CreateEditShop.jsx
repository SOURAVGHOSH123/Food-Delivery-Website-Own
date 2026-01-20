import React, { useRef, useState } from 'react'
import { IoArrowBack } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FaUtensils } from "react-icons/fa";
import Input from '../components/Input'
import Button from '../components/Button'
import { serverUrl } from '../App';
import { setMyShopData } from '../redux/ownerSlice';
import axios from 'axios';
import { ClipLoader } from 'react-spinners';

function CreateEditShop() {
   const [loading, setLoading] = useState(false)
   const navigate = useNavigate()
   const { currentCity, currentState, currentAddress } = useSelector(state => state.user)
   const { myShopData } = useSelector(state => state.owner)
   const [name, setName] = useState(myShopData?.name || "")
   const [city, setCity] = useState(myShopData?.city || currentCity)
   const [state, setState] = useState(myShopData?.state || currentState)
   const [address, setAddress] = useState(myShopData?.address || currentAddress)
   const [frontendImage, setFrontendImage] = useState(myShopData?.image || null)
   const [backendImage, setBackendImage] = useState(null)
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
         formData.append("city", city)
         formData.append("state", state)
         formData.append("address", address)
         if (backendImage) {
            formData.append("image", backendImage)
         }
         const result = await axios.post(`${serverUrl}/api/shop/create-edit`,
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
                  {myShopData ? "Edit Shop" : "Add Shop"}
               </div>
            </div>
            <form>
               <Input
                  type="text"
                  label="Name: "
                  className="focus:ring-2 focus:ring-orange-400"
                  placeholder="Enter your Shop Name"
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
                  // value={frontendImage}
                  />
                  {frontendImage &&
                     <div className='mt-4 mb-2'>
                        <img src={frontendImage} alt="" className='w-full h-48 rounded-lg
                     object-cover border'/>
                     </div>
                  }
               </div>
               <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                  <Input
                     type="text"
                     label="City: "
                     className="focus:ring-2 focus:ring-orange-400"
                     placeholder="Enter your City"
                     onChange={(e) => setCity(e.target.value)}
                     value={city}
                  />
                  <Input
                     type="text"
                     label="State: "
                     className="focus:ring-2 focus:ring-orange-400"
                     placeholder="Enter your State"
                     onChange={(e) => setState(e.target.value)}
                     value={state}
                  />
               </div>
               <Input
                  type="text"
                  label="Address: "
                  className="focus:ring-2 focus:ring-orange-400"
                  placeholder="Enter your Shop Address"
                  onChange={(e) => setAddress(e.target.value)}
                  value={address}
               />
               <Button
                  type="submit"
                  onClick={handleSubmit}
                  className={`w-full font-semibold border justify-center gap-2 items-center
                  shadow-md transition-all duration-200 hover:bg-orange-600 cursor-pointer
                  hover:shadow-lg`}>
                  {loading ? <ClipLoader size={20} color='white' /> : "Save"}
               </Button>
            </form>
         </div >
      </div >
   )
}

export default CreateEditShop