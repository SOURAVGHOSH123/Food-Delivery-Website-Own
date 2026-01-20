import { useState, useEffect } from 'react'
import axios from 'axios'
import { serverUrl } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setShopsInMyCity, setUserData } from '../redux/userSlice'

function useGetShopByCity() {
   const dispatch = useDispatch()
   const { currentCity } = useSelector(state => state.user)
   useEffect(() => {
      const fetchShop = async () => {
         try {
            const response = await axios.get(`${serverUrl}/api/shop/get-shop-by-city/${currentCity}`, {
               withCredentials: true
            })
            console.log(response.data)
            dispatch(setShopsInMyCity(response.data))
         } catch (error) {
            console.log(error)
         }
      }
      fetchShop()
   }, [currentCity])
}

export default useGetShopByCity
