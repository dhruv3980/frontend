import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'
const SpecialityMenu = () => {
  return (
    <div id='speciality' className='flex flex-col text-center justify-center items-center gap-4 py-16 text-gray-800' >
        <p className='font-medium text-3xl'>Find by Speciality</p>
        <p className='font-normal text-sm'>Simply browse through our extensive list of trusted doctors, <br  className='hidden sm:block'/> schedule your appointment hassle-free.</p>

        <div className='flex sm:justify-center gap-4 pt-5 w-full overflow-scroll'>
          {specialityData.map((data,index)=>{
            return (
              <Link onClick={()=>scrollTo(0,0)} key={index} to={`/doctors/${data.speciality}` } className='flex flex-col items-center text-xs cursor-pointer hover:translate-y-[-10px] transition-all duration-50'>
                <img className='w-16 sm:w-24 mb-2' src={data.image} alt="" />
                <p>{data.speciality}</p>
              </Link>
            )
          })}

        </div>        
    </div>
  )
}

export default SpecialityMenu
