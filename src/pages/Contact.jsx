import React from 'react'
import { useNavigate } from 'react-router-dom'

const Contact = () => {

  const navigate = useNavigate();

  return (
    <div>
      <h1 className='text-4xl'>Contact Page</h1>
      <br/>
      <div className='flex flex-row gap-2'>
        <button onClick={()=> navigate('/contact/info')} className='border rounded-lg w-35 cursor-pointer'>Info</button>
        <button onClick={()=> navigate('/contact/form')} className='border rounded-lg w-35 cursor-pointer'>Contact</button>
      </div>
    </div>
  )
}

export default Contact