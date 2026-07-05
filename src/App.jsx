import React from 'react'
import Login from './components/Login'
import Register from './components/Register'
import UserCard from './components/UserCard'

import { useState } from 'react'

function App() {


  let [toggle , setToggle] = useState(true)
  let [udata,setUdata] = useState([])
  console.log(udata)

 

  return (
    <>
    <h1 className='font-semibold text-3xl p-0.5 bg-blue-600 text-center'>Add-Users</h1>
   <div className='flex h-screen '>
    <div className='h-screen  gap-2 w-70  bg-gray-200'>
        
   {toggle ? <Register  setUdata={setUdata} toggle={setToggle}/> : <Login toggle={setToggle}/>}

</div>


<div className='max-h-screen ml-1 bg-blue-200 w-screen flex-wrap flex gap-2 p-4'>
 

 {
  udata.map((ele)=>{
       return <UserCard users={ele}/>
  })
 }
</div>
   </div>

   </>     
   
  )
}

export default App