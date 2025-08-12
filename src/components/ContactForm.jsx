import React from 'react'

const ContactForm = () => {
  return (
    <div className='p-10'>
        <form action="" className='flex flex-col w-50 align-baseline'>
            <input type='text' placeholder='name' className='border rounded-lg p-1'></input>
            <br/>
            <input type='email' placeholder='email' className='border rounded-lg p-1'></input>
            <br/>
            <textarea name="" placeholder='message' id="" className='border rounded-lg p-1'></textarea>
            <br/>
            <button type='submit' className='border rounded-lg p-1 bg-black text-white'>submit</button>
        </form>
        
        
    </div>
  )
}

export default ContactForm