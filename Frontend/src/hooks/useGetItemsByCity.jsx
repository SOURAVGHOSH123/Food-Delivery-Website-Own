import { useState, useEffect } from 'react'
import axios from 'axios'
import { serverUrl } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setItemsInMyCity, setUserData } from '../redux/userSlice'

function useGetItemsByCity() {
   const dispatch = useDispatch()
   const { currentCity } = useSelector(state => state.user)
   useEffect(() => {
      const fetchItem = async () => {
         try {
            const response = await axios.get(`${serverUrl}/api/item/get-item-by-city/${currentCity}`, {
               withCredentials: true
            })
            console.log(response.data)
            dispatch(setItemsInMyCity(response.data))
         } catch (error) {
            console.log(error)
         }
      }
      fetchItem()
   }, [currentCity])
}

export default useGetItemsByCity
