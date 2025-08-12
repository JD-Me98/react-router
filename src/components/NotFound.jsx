import React from 'react'
import { useNavigate } from 'react-router-dom';
const NotFound = () => {

    const navigate = useNavigate();

  return (
    <div>
        <h2 className='text-5xl '>404 | Page not found</h2>
        <br/>
        <button onClick={()=> navigate('/')} className='rounded-lg p-2 border cursor-pointer'>Go to Home page</button>
    </div>
  )
}

export default NotFound