import { useState, useEffect } from 'react'
import axios from 'axios'
import { serverUrl } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setUserData, setCurrentAddress, setCurrentCity, setCurrentState } from '../redux/userSlice'

function useGetCity() {
   const dispatch = useDispatch()
   const { userData } = useSelector(state => state.user)
   const apikey = import.meta.env.VITE_GEOAPIFY_API_KEY;
   useEffect(() => {
      navigator.geolocation.getCurrentPosition(async (current) => {
         // console.log(current);
         const longitude = current.coords.longitude;
         const latitude = current.coords.latitude;
         const response = await axios.get(`https://api.geoapify.com/v1/geocode/reverse?lat=${latitude}&lon=${longitude}&apiKey=${apikey}`)
         // console.log(response)
         // console.log(response.data.features[0].properties.city)
         // console.log(response.data.features[0].properties.state)
         // console.log(response.data.features[0].properties.address_line1)
         dispatch(setCurrentCity(response?.data?.features[0]?.properties?.city))
         dispatch(setCurrentState(response?.data?.features[0]?.properties?.state))
         dispatch(setCurrentAddress(response?.data?.features[0]?.properties?.address_line2 || response?.data?.features[0]?.properties?.address_line1))
      })
   }, [userData])
}

export default useGetCity;
