import React from 'react'
import { useSelector } from 'react-redux'
// import { UserDashboard, OwnerDashboard, DeliveryBoyDashboard } from '../components'
import DeliveryBoyDashboard from '../components/DeliveryBoyDashboard'
import UserDashboard from '../components/UserDashboard'
import OwnerDashboard from '../components/OwnerDashboard'
import Nav from '../components/Nav'

function Home() {
   const { userData } = useSelector(state => state.user)
   return (
      <div className='flex flex-col items-center p-[100px] w-[100vw]
      bg-[#fff9f6] min-h-[100vh]'>
         {userData.role === "user" && <UserDashboard />}
         {userData.role === "owner" && <OwnerDashboard />}
         {userData.role === "deliveryBoy" && <DeliveryBoyDashboard />}
         {/* <Nav /> */}
      </div>
   )
}

export default Home