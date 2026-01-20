import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import axios from 'axios'
import { serverUrl } from '../App'
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { auth } from '../../firebase'
import { ClipLoader } from 'react-spinners'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice'

function SignIn() {
   const primaryColor = '#ff4d2d'
   const hoverColor = '#e64323'
   const bgColor = 'fff9f6'
   const borderColor = '#ddd'

   const [error, setError] = useState("")
   const [showPassword, setShowPassword] = useState(false)
   const navigate = useNavigate()
   const [email, setEmail] = useState('')
   const [password, setPassword] = useState('')
   const [loading, setLoading] = useState(false)
   const dispatch = useDispatch()

   const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true)
      try {
         const response = await axios.post(`${serverUrl}/api/auth/signin`, {
            email, password
         }, { withCredentials: true })
         dispatch(setUserData(response.data))
         // console.log(response);
         setEmail("")
         setPassword("")
         setError("")
         setLoading(false)
      } catch (error) {
         // console.log(error);
         setError(error.response?.data?.message || error.message);
         setLoading(false)
      }
   }

   const handleGoogleAuth = async () => {
      const provider = new GoogleAuthProvider()
      const response = await signInWithPopup(auth, provider)
      try {
         const { data } = await axios.post(`${serverUrl}/api/auth/google-auth`, {
            email: response.user.email
         }, { withCredentials: true })
         dispatch(setUserData(data))
         // console.log(data);
         setError("")
      }
      catch (error) {
         // console.log(error);
         setError(error.response?.data?.message || error.message);
      }
   }

   return (
      <div className='min-h-screen flex items-center justify-center w-full p-4' style={{ backgroundColor: bgColor }}>
         <div className={`w-full mx-auto max-w-md shadow-lg rounded-xl mb-5 p-8 border-[ipx] border-block/10 bg-white`}
            style={{ border: `1px solid ${borderColor}` }}>
            <h2 className="text-center text-2xl font-bold leading-tight mb-2"
               style={{ color: primaryColor }}>
               Foodies</h2>
            <p className="mb-2 text-center text-base text-black/60">
               Login Your Account to Get Started with Delicious Food Delivery
            </p>

            {error && <p className='text-red-600 mt-8 text-center'>
               {error}</p>}

            <form onSubmit={handleSubmit}>
               <div className='space-y-5'>
                  {/* email */}
                  <Input
                     type="email"
                     label="Email: "
                     placeholder="Enter your email"
                     style={{ border: `1px solid ${borderColor}` }}
                     onChange={(e) => setEmail(e.target.value)}
                     value={email}
                  />

                  {/* password */}
                  <div className='w-full mb-4'>
                     <label
                        className={`inline-block text-gray-600 font-medium mb-1 ml-1 pl-1`}
                        htmlFor="password">Password: </label>
                     <div className='relative'>
                        <input
                           type={`${showPassword ? "text" : "password"}`}
                           placeholder='Enter your password'
                           style={{ border: `1px solid ${borderColor}` }}
                           className={`w-full px-3 py-2 text-block rounded-lg duration-200 border 
                           focus:border-orange-400 outline-none focus:outline-none`}
                           onChange={(e) => setPassword(e.target.value)}
                           value={password}
                           required
                        />
                        <button
                           type="button"
                           className='absolute cursor-pointer right-3 top-3 text-gray-500'
                           onClick={() => { setShowPassword(prev => !prev) }}>
                           {!showPassword ? <FaRegEye /> : <FaRegEyeSlash />}</button>
                     </div>
                  </div>

                  {/* forget password */}

                  <div className='text-[#ff4d2d] text-right mb-4 font-medium w-full cursor-pointer'
                     onClick={() => navigate('/forgetpassword')}>
                     Forget Password</div>

                  <Button
                     type="submit"
                     // onClick={handleSubmit}
                     className={`w-full border justify-center gap-2 items-center transition
                     duration-200 bg-[#ff4d2d] hover:bg-[#e64323] cursor-pointer`} disabled={loading}>
                     {loading ? <ClipLoader size={20} color='white' /> : "Login Account"}</Button>
               </div>
            </form>
            <p className='text-center m-3 text-xl w-full text-gray-900'>or</p>

            <Button
               textColor='text-[#ff4d2d]'
               onClick={handleGoogleAuth}
               className={`w-full flex mt-4 cursor-pointer border justify-center gap-2 items-center 
               transition duration-200 bg-gray-50 hover:bg-gray-200`}>
               <FcGoogle size={20} /><span>login with Google</span>
            </Button>
            <p className='text-center mt-4 cursor-pointer'
               onClick={() => navigate('/signup')}>Don't have an Account ?
               <span className='text-[#ff4d2d]'> SignUp</span></p>

         </div>
      </div>
   )
}

export default SignIn