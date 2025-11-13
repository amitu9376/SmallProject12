import React from 'react'

function Home() {
  return (
    <div className='  flex flex-col h-100 w-250 m-10 p-20 content-center  absolute top-12'>

        <div className='bg-gray-200 text-gray-700 p-8 py-5 rounded-3xl w-50 h-15 flex content-center justify-center ml-6'>
            <p className=' text-center'> Digital Marketing </p>
        </div>

         <h1 className='  flex flex-col text-6xl p-5 mr-30'>
            Grow Your Business With Data-Driven Digital Marketing
         </h1>
         <p className=' p-8'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugit, laboriosam!
         </p>

         <div className=' flex justify-start gap-5  ml-7 '>
            <button className=' bg-green-300 w-40 h-12 rounded-xl text-green-800'> Read More</button>
            <button className=' bg-green-800 w-40 h-12 rounded-xl text-green-300'> Contact us </button>
         </div>

         <div className=' bg-green-800 flex h-77 w-220 absolute top-170  rounded-2xl'>

            <div>
                <img className=' w-60 h-60 rounded-2xl flex justify-center mt-10 ml-7' src="https://media.istockphoto.com/id/1362714715/photo/mother-and-daughter-using-digital-tablet-at-pottery-workshop.webp?a=1&b=1&s=612x612&w=0&k=20&c=fISbXSNr9FS0Qb9jsr_tsp_UszQ2qgoX3RKNqMmR93Y=" alt="" />
            </div>

            <div className=' flex flex-col justify-center w-100 ml-23 gap-5'>
                <h4 className=' text-white text-4xl'>
                    Maximize Your Growth With Our Expert Digital Marketing
                </h4>
                <p className=' text-white'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem beatae possimus et?
                </p>
                <button className=' bg-green-500 w-33 h-15 rounded-2xl'> Learn More </button>
            </div>



         </div>


         


    </div>
  )
}

export default Home