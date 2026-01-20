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
import { auth, app } from '../../firebase'
import { ClipLoader } from 'react-spinners'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice'

function SignUp() {
   const primaryColor = '#ff4d2d'
   const hoverColor = '#e64323'
   const bgColor = 'fff9f6'
   const borderColor = '#ddd'

   const [error, setError] = useState("")
   const [showPassword, setShowPassword] = useState(false)
   const [role, setRole] = useState("user")
   const navigate = useNavigate()
   const [fullname, setFullName] = useState('')
   const [email, setEmail] = useState('')
   const [password, setPassword] = useState('')
   const [mobile, setMobile] = useState('')
   const [loading, setLoading] = useState(false)
   const dispatch = useDispatch()

   const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true)
      try {
         const response = await axios.post(`${serverUrl}/api/auth/signup`, {
            fullname, email, password, mobile, role
         }, { withCredentials: true })
         dispatch(setUserData(response.data))
         // console.log(response);
         setFullName("")
         setEmail("")
         setMobile("")
         setRole("user")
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
      if (!mobile) {
         return setError("Mobile number required")
      }
      const provider = new GoogleAuthProvider()
      const response = await signInWithPopup(auth, provider)
      try {
         const { data } = await axios.post(`${serverUrl}/api/auth/google-auth`, {
            fullname: response.user.displayName,
            email: response.user.email,
            role,
            mobile
         }, { withCredentials: true })
         dispatch(setUserData(data))
         // console.log(data);
         setRole("user")
         setMobile("")
         setError("")
      } catch (error) {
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
               Create Your Account to Get Started with Delicious Food Delivery
            </p>

            {error && <p className='text-red-600 mt-8 text-center'>
               {error}</p>}

            <form>
               <div className='space-y-5'>

                  {/* full name */}
                  <Input
                     label="Full name: "
                     type="text"
                     style={{ border: `1px solid ${borderColor}` }}
                     placeholder="Enter your full name"
                     onChange={(e) => setFullName(e.target.value)}
                     value={fullname}
                  />
                  {/* email */}
                  <Input
                     type="email"
                     label="Email: "
                     placeholder="Enter your email"
                     style={{ border: `1px solid ${borderColor}` }}
                     onChange={(e) => setEmail(e.target.value)}
                     value={email}
                  />
                  {/* mobile */}
                  <Input
                     pattern="[0-9]{10}"
                     type="tel"
                     label="Mobile: "
                     placeholder="Enter Your Mobile No."
                     style={{ border: `1px solid ${borderColor}` }}
                     onChange={(e) => setMobile(e.target.value)}
                     value={mobile}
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
                        />
                        <button
                           type="button"
                           className='absolute cursor-pointer right-3 top-3 text-gray-500'
                           onClick={() => { setShowPassword((prev) => !prev) }}>
                           {!showPassword ? <FaRegEye /> : <FaRegEyeSlash />}</button>
                     </div>
                  </div>

                  {/* role */}
                  <div className='w-full mb-4'>
                     <label
                        className={`inline-block text-gray-600 font-medium mb-1 ml-1 pl-1`}
                        htmlFor="password">Role: </label>
                     <div className='flex gap-3'>
                        {["user", "owner", "deliveryBoy"].map((r) => (
                           <button
                              type="button"
                              key={r}
                              className='flex-1 border rounded-lg px-3 py-2 text-center font-medium transition-colors cursor-pointer'
                              onClick={() => setRole(r)}
                              style={
                                 role == r ? { backgroundColor: primaryColor, color: "white" } :
                                    { border: `1px solid ${borderColor}`, color: primaryColor }
                              }
                           >{r}</button>
                        ))}
                     </div>
                  </div>

                  <Button
                     type="submit"
                     onClick={handleSubmit}
                     className={`w-full border justify-center gap-2 items-center transition
                     duration-200 bg-[#ff4d2d] hover:bg-[#e64323] cursor-pointer`} disabled={loading}>
                     {loading ? <ClipLoader size={20} color='white' /> : "Create Account"}
                  </Button>
               </div>
            </form>
            <p className='text-center m-3 text-xl w-full text-gray-900'>or</p>

            <Button
               textColor='text-[#ff4d2d]'
               className={`w-full flex mt-4 cursor-pointer border justify-center gap-2 items-center 
               transition duration-200 bg-gray-50 hover:bg-gray-200`}
               onClick={handleGoogleAuth}>
               <FcGoogle size={20} /><span>Signup with Google</span>
            </Button>
            <p className='text-center mt-4 cursor-pointer'
               onClick={() => navigate('/signin')}>Already have an Account ?
               <span className='text-[#ff4d2d]'> Signin</span></p>
         </div>
      </div>
   )
}

export default SignUp