import React from 'react'

function ContactUs() {
  return (
    <div id='contact-us'>

        <div className='flex mt-5 bg-green-950  h-100 gap-50'>

            <div className=' flex flex-col mt-15 ml-30 gap-10  '>
                <img className='w-26 h-20 rounded-2xl' src="https://images.unsplash.com/photo-1681928412599-8e7533ee5ef1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGxvZ28lMjBpY29ufGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600" alt="" />

                <p className=' text-gray-400 '> Lorem ipsum, dolor sit amet consectetur adipisicing elit. Delectus, <br/> recusandae! Lorem ipsum dolor sit amet.</p>

                <h3 className=' text-white'> Follow US :</h3>
            </div>
            <div className=' flex flex-col gap-5 mt-23 '>
                <h3 className='text-2xl  text-white'> Navigation</h3>
                <h3 className=' text-gray-400'> Home</h3>
                <h3 className=' text-gray-400'> About Us</h3>
                <h3 className=' text-gray-400'> Services</h3>
                <h3 className=' text-gray-400'> FAQs</h3>
            </div>
            <div className=' flex flex-col gap-5 mt-23 '>
                <h3 className='text-2xl  text-white' > Quick Link</h3>
                <h3 className=' text-gray-400'> FAQs</h3>
                <h3 className=' text-gray-400'> Contact</h3>
                <h3 className=' text-gray-400'> Pages</h3>
                <h3 className=' text-gray-400'> Blog</h3>
            </div>
            <div className=' flex flex-col gap-5 mt-23 '>
                <h3 className='text-2xl  text-white'> Contact Info</h3>
                <h3 className=' text-gray-400'> +911111111111</h3>
                <h3 className=' text-gray-400'> Example@gmail.com</h3>
                <h3 className=' text-gray-400'> Address Link Here</h3>
            </div>

        </div>


    </div>
  )
}

export default ContactUs