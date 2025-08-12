import React from 'react'
import logo from '../assets/icons8-git-50.png';
import { NavLink, useNavigate } from 'react-router-dom';
const Navbar = () => {

  const navigate = useNavigate();

  return (
    <div className='container mx-auto h-16 text-black flex items-center justify-between px-4'>
        <img src={logo} alt=''/>
        <ul className='flex w-100 justify-around shadow rounded-2xl p-1.5'>
            <NavLink to="/" className={({ isActive }) => isActive ? "text-amber-500 " : "text-black hover:text-amber-500"}>
            <li>Home</li>
            </NavLink>
            <NavLink to="/products" className={({ isActive }) => isActive ? "text-amber-500 " : "text-black hover:text-amber-500"}>
            <li>Products</li>
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? "text-amber-500 " : "text-black hover:text-amber-500"}>
            <li>About</li>
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? "text-amber-500 " : "text-black hover:text-amber-500"}>
            <li>Contact</li>
            </NavLink>
        </ul>
        <button onClick={()=> navigate('/Contact', {replace:true})} className='bg-black text-white rounded-2xl w-32 h-8 cursor-pointer'>Get Started</button>
    </div>
  )
}

export default Navbar