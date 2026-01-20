import { useState, useEffect } from 'react'
import axios from 'axios'
import { serverUrl } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setUserData } from '../redux/userSlice'
import { setMyShopData } from '../redux/ownerSlice'

function useGetMyShop() {
   const dispatch = useDispatch()
   const { userData } = useSelector(state => state.user)
   useEffect(() => {
      const fetchShop = async () => {
         try {
            const response = await axios.get(`${serverUrl}/api/shop/get-my`, {
               withCredentials: true
            })
            // console.log(response)
            dispatch(setMyShopData(response.data))
         } catch (error) {
            console.log(error)
         }
      }
      fetchShop()
   }, [userData])
}

export default useGetMyShop
