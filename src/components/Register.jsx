import React, { useState } from 'react'

function Register({toggle,setUdata}) {

let [fdata ,setFdata] = useState({
  name:"",
  email:"",
  password:"",
  image:""
})




let handleform = (e) =>{

  let {name,value} = e.target;
  setFdata({...fdata,[name]:value});
}

let handledata = (e) =>{
e.preventDefault();
setUdata((prev)=>[...prev,fdata])

setFdata({
  name:"",
  email:"",
  password:"",
  image:""

  
})
 
}

  return (
    <div className='h-70 mt-2  mt-1 w-65 bg-white flex flex-col gap-3 rounded-lg justify-center p-4'>
        <h4 className='font-semibold'>Register</h4>
<form onSubmit={handledata} className='flex flex-col gap-3 justify-center'>
           <input className='text-sm border-2 border-gray-300 p-1 rounded' onChange={handleform} required value={fdata.name}  type='text' placeholder='Name' name='name'></input>
          <input className='text-sm border-2 border-gray-300 p-1 rounded' onChange={handleform} required value={fdata.email} type='text' placeholder='Email' name='email'></input>
           <input className='text-sm border-2 border-gray-300 p-1 rounded' onChange={handleform} required value={fdata.password} type='text' placeholder='Password' name='password'></input>
                     <input className='text-sm border-2 border-gray-300 p-1 rounded' onChange={handleform} required value={fdata.image} type='url' placeholder='url' name='image'></input>
           <button className='bg-blue-600 text-white p-0.5 rounded cursor-pointer'>Register</button>
</form>
           <p className='text-xs font-semibold'>Already have an Account ? <span className='text-blue-700 cursor-pointer' onClick={()=>{toggle((prev)=> !prev)}}>Login here</span></p>
    </div>

  )
}

export default Register