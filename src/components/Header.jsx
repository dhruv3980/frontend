import React from 'react'
import { assets } from '../assets/assets'


const Header = () => {
  return (
    <div className='bg-[#5f6FFF] flex flex-col md:flex-row flex-wrap rounded-lg md:px-10 lg:px-20'>
      {/* -------------leftside --- -------*/}
    
        <div className='md:w-1/2 flex flex-col items-center justify-center gap-4 py-1 m-auto md:py-[10vw] md:mb-[-30px]'>
            <p className='text-3xl  md:text-4xl lg:text-5xl text-white font-semibold leading-tight'>Book Appoitment <br /> with Trusted Doctors</p>
            <div className='flex flex-col md:flex-row items-center gap-3 text-white text-sm font-light'>
                <img className='w-28' src={assets.group_profiles} alt="" />
                <p className='px-2'>Simply browse through our extensive list of trusted doctors, <br className='hidden sm:block' /> schedule your appointment hassle-free. </p>
            </div>

            <a href="#speciality" className='flex items-center gap-2 bg-white px-8 py-3 rounded-full  text-gray-600 text-sm m-auto hover:scale-105 transition-all duration-300'>
                Book appoitment <img className='w-3' src = {assets.arrow_icon} alt=''/>
            </a>


        </div>

        {/*------------rightside -----------*/ }

        <div className='md:w-1/2 relative '>
            <img  className='w-full md:absolute bottom-0 h-auto rounded-lg' src={assets.header_img}/>

        </div>

    </div>
  )
}

export default Header
