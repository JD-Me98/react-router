import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'

const RootLayout = () => {
  return (
    <div>
        <Navbar />
        <div className='text-center flex w-screen h-[80vh] justify-center items-center'>
        <Outlet />
        </div>
    </div>
  )
}

export default RootLayout