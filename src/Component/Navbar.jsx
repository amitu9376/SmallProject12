import React from 'react'

function Navbar() {
  return (
    <div className=' w-full h-25  flex justify-between items-center content-between shadow-2xs '>

        <div className=' ml-40 mt-1'>
            <img className='w-16 h-20 sm:w-20   rounded-4xl' src="https://images.unsplash.com/photo-1681928412599-8e7533ee5ef1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGxvZ28lMjBpY29ufGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600" alt="" />
        </div>

        <div className=' flex space-x-10 px-20 text-gray-700 absolute left-1/2 '>
            <a href="#home" className='sm:hover:border-b'> HOME </a>
            <a href="#about" className='sm:hover:border-b'> ABOUT </a>
            <a href="#services" className='sm:hover:border-b'> SERVICES </a>
            <a href="#contact-us" className='sm:hover:border-b'> CONTACT US </a>
        </div>

        <button className=' bg-green-400 rounded-3xl p-4 mr-15'> Get Started </button>
    </div>
  )
}

export default Navbar