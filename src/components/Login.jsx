import React from 'react'

function Login({toggle}) {
  return (
    <div className='h-70 mt-1 w-65 bg-white flex flex-col gap-3 rounded-lg justify-center p-4'>
        <h4 className='font-semibold'>Login</h4>
       <form className='flex flex-col gap-3 justify-center'>
          <input className=' text-sm border-2 border-gray-300 p-1 rounded'  type='text' placeholder='Name'></input>

           <input className='text-sm border-2 border-gray-300 p-1 rounded' type='text' placeholder='Password'></input>
           <button className=' bg-blue-600 text-white p-0.5 rounded cursor-pointer'>Login</button>
       </form>
           <p className='text-xs font-semibold'>Don't have an Account ? <span className='text-blue-700 cursor-pointer' onClick={()=>{toggle((prev)=> !prev)}}>Create Account</span></p>
    </div>
  )
}

export default Login