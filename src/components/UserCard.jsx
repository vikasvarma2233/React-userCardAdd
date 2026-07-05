import React from 'react'

const  UserCard =({users}) =>{
  return (
    <div className='p-4 border-gray-400 h-fit w-55 border rounded bg-white'>
        <div className='  h-50 rounded overflow-hidden'>
            <img className='h-full w-full rounded-3xl' src={users.image}></img>
        </div>
    <div>
        <h1> <span className='font-bold'>Name :</span>{users.name}</h1>
        <p><span className='font-bold'>Email :</span>{users.email}</p>
    </div>
    {/* <button>Del</button> */}
    </div>
  )
}

export default UserCard