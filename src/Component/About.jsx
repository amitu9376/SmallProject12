import React from 'react'

function About() {
  return (
    <div id='about' className=' flex absolute top-330 w-full h-50  '>

         <h4 className=' w-20 h-10 bg-gray-400 ml-25 flex items-center text-center rounded-3xl mb-10'> About </h4>
    
        <div className='  flex absolute left-0 top-10 ml-5'>
            <h3 className=' text-4xl w-[35%] ml-15 mt-8 flex flex-wrap '>
                Maximize Your Growth With Our Digital Marketing
            </h3>
            <p className=' text-s text-gray-700 w-[35%] ml-80 flex flex-wrap mt-7'>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorem facere repudiandae quae aspernatur voluptatum saepe!
            </p>
        </div>

        <div className=' absolute top-55 flex ml-20'>
            <img className=' w-170 h-100 rounded-3xl' src="https://media.istockphoto.com/id/1081869346/photo/well-crack-through-this-code-tonight.jpg?s=612x612&w=0&k=20&c=E2VUWiLtxP7Pz5zrAxO4u69obuzg6JpfCFQpOQRGGOc=" alt="" />
    
        </div>


        <div className=' bg-gray-100 w-[600px] flex justify-end p-10 absolute top-55 right-28 rounded-2xl gap-10'>


            <div  className=' flex flex-col space-y-6 w-full  gap-4 p-3' >
                <div className='  flex justify-center items-center w-full '>
                    <h4 className=' bg-green-400 text-2xl w-20 h-10 text-center rounded-xl mb-6'> 01</h4>
                    <div className=' flex flex-col  ml-7 gap-2'>
                        <h4 className=' text-xl'> Customized Strategies</h4>
                        <p className=' text-sm'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi, amet?</p>
                    </div>
                </div>
                <div className=' flex justify-center items-center w-full'>

                <div className=' flex justify-center items-center w-full'>
                    <h4 className=' bg-green-400 text-2xl w-20 h-10 text-center rounded-xl mb-6'> 02</h4>
                    <div className=' flex flex-col  ml-7 gap-2'>
                        <h4 className=' text-xl' > Experienced Team</h4>
                        <p className=' text-sm'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi, amet?</p>
                    </div>
                </div>
                    {/* <h4> 02</h4>
                    <h4>Experienced Team </h4>
                    <p> Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, voluptatem?</p> */}

                </div>
                <div className=' flex justify-center items-center w-full'>

                <div className=' flex justify-center items-center w-full '>
                    <h4 className=' bg-green-400 text-2xl w-20 h-10 text-center rounded-xl mb-6'> 03</h4>
                    <div className=' flex flex-col ml-7 gap-2'>
                        <h4 className=' text-xl'> Client-Centric Approach </h4>
                        <p className=' text-sm'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi, amet?</p>
                    </div>
                </div>
                    {/* <h4> 03</h4>
                    <h4> Client-Centric Approach</h4>
                    <p> Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam, laborum.</p> */}

                </div>
            </div>
            </div>


            <div className=' bg-green-950 flex flex-col mt-180 w-full h-130 absolute right-0 '>
                
               <div className='flex flex-col ml-23 mt-20 gap-6 w-120 '>

                 <h4 className=' text-shadow-green-400 text-green-300'> Features </h4>

                 <h3 className=' text-white text-3xl'> What Makes Ours Digital Marketing Agency  Stand Out ? </h3>

               </div>

               <div className=' flex items-center justify-center mt-20 h-40 gap-10'>
                 <div className=' bg-white flex flex-col w-120 h-50 rounded-2xl items-center'>

                    <div className=' mt-5 ml-5 '>
                        <h3 className=' text-3xl'> Data-Driven Marketing <br/> strategies</h3>
                        <p className='text-gray-500 mt-5'> Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusamus, iusto.</p>
                    </div>

                 </div>


                 <div className=' bg-white flex flex-col w-120 h-50 rounded-2xl items-center'>

                    <div className=' mt-5 ml-5 '>
                        <h3 className=' text-3xl'> Cutting-Edge SEO & Organic Growth</h3>
                        <p className='text-gray-500 mt-5'> Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusamus, iusto.</p>
                    </div>

                 </div>


                 <div className=' bg-white flex flex-col w-120 h-50 rounded-2xl items-center' >

                    <div className=' mt-5 ml-5 gap-10'>
                        <h3 className=' text-3xl'> Cutting-Edge SEO & Organic Growth  </h3>
                        <p className='text-gray-500 mt-5'> Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusamus, iusto.</p>
                    </div>

                 </div>
               </div>




            </div>


    </div>
  )
}

export default About