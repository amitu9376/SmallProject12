import React from 'react'

function Profile() {
  return (
    <div className=' flex flex-col '>

        <div className=' flex justify-end mt-10 mr-15 absolute right-10 top-24 '>
            <img className=' w-100 h-140 rounded-2xl' src="https://images.unsplash.com/photo-1488751045188-3c55bbf9a3fa?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d29ya2luZyUyMGdpcmx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600" alt="" />
         </div>

         <div className=' bg-gray-200 flex flex-col justify-center absolute top-190 right-10  h-40 w-115 rounded-2xl m-3 '>
            <h5 className=' text-2xl flex content-center justify-center mr-50'>  Success Our Priority</h5>
            <p className=' flex justify-center mr-14 text-xs text-gray-500 mt-6'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi, non!</p>
         </div>

         <div className=' bg-green-400 flex flex-col justify-center absolute top-240 right-10  h-25 w-115 rounded-2xl m-3'> 
            <h2 className=' text-5xl flex justify-center gap-9'> 254+  302+   501+</h2>
         </div>





    </div>
  )
}

export default Profile