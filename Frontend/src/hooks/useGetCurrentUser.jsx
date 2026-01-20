import { useState, useEffect } from 'react'
import axios from 'axios'
import { serverUrl } from '../App'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice'

function useGetCurrentUser() {
   const dispatch = useDispatch()
   useEffect(() => {
      const fetchUser = async () => {
         try {
            const response = await axios.get(`${serverUrl}/api/user/current`, {
               withCredentials: true
            })
            // console.log(response)
            dispatch(setUserData(response.data))
         } catch (error) {
            console.log(error)
         }
      }
      fetchUser()
   }, [])
}

export default useGetCurrentUser
