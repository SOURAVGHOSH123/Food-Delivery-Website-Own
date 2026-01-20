import React from 'react'
import { FaPen } from "react-icons/fa";
import { BsTrash3Fill } from "react-icons/bs";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { serverUrl } from '../App';
import { useDispatch } from 'react-redux';
import { setMyShopData } from '../redux/ownerSlice';

function OwnerItemCard({ data }) {
   const navigate = useNavigate()
   const dispatch = useDispatch()
   const handleDelete = async () => {
      try {
         const result = await axios.get(`${serverUrl}/api/item/delete/${data._id}`, {
            withCredentials: true
         })
         dispatch(setMyShopData(result.data))
      } catch (error) {
         console.log(error);
      }
   }
   return (
      <div className='w-full flex bg-white shadow-lg rounded-lg 
      overflow-hidden border border-[#ff4d2d] max-w-2xl'>
         <div className='w-48 flex-shrink-0 bg-gray-100'>
            <img src={data.image} alt={data.name} className='w-full h-full object-cover' />
         </div>
         <div className='flex flex-col justify-between p-3 flex-1'>
            <div>
               <h2 className='text-base text-[#ff4d2d] font-medium'>{data.name}</h2>
               <p><span className='font-medium text-gray-70'>Category: </span>{data.categories}</p>
               <p><span className='font-medium text-gray-70'>Food Type: </span>{data.foodType}</p>
            </div>
            <div className='flex justify-between items-center'>
               <div>
                  <span className='font-medium text-gray-70'>
                     Price: </span>{data.price}
               </div>
               <div className='flex items-center gap-2'>
                  <div className='p-2 rounded-full text-[#ff4d2d] hover:bg-[#ff4d2d]/10 cursor-pointer'>
                     <FaPen size={20} onClick={() => navigate(`/edit-item/${data._id}`)}
                     /></div>
                  <div className='p-2 rounded-full text-[#ff4d2d] hover:bg-[#ff4d2d]/10 cursor-pointer'>
                     <BsTrash3Fill size={20}
                        onClick={handleDelete}
                     /></div>
               </div>
            </div>
         </div>
      </div>
   )
}

export default OwnerItemCard