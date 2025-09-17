import React from 'react'
import { assets } from '../assets/assets'
import { Link, useNavigate } from 'react-router-dom'

const Footer = () => {
  const navigate = useNavigate()
  return (
    <div className='md:mx-10 '>
        <div className="flex flex-col md:flex-row justify-between ">
        {/** ----------left ----------- */}
        <div className='sm:w-full md:w-2/4 mb-5'>
            {/* <img className='w-40 mb-4' src={assets.logo} alt="" /> */}
            <p className='w-full md:w-2/3 text-gray-600 leading-6 ' >HealthCarePro is dedicated to connecting patients with trusted medical professionals for timely consultations and personalized care. Your health is our priority.</p>
        </div>

        {/** ---------center------------ */}

        <div className='mb-3' >
            <p className='text-xl font-medium mb-2'>COMPANY</p>
            <ul className='text-gray-600'>
                <Link to='/'>Home</Link>
                <br />
                <Link to='/about'>About us</Link>
                <br />
                <Link>Delivery</Link>
                <br />
                <Link>Privacy policy</Link>
                <br />
            </ul>
        </div>

        {/**------------right ---------- */}
        <div className='mb-3' >
            <p className='text-xl font-medium mb-2'>GET IN TOUCH</p>
            <ul className='text-gray-600'>
                <li>9761224404</li>
                <li>divya.tech@gmail.com</li>
            </ul>

        </div>


      </div>

      <hr />
      <p className='py-5 text-center text-sm font-medium'>Copyright 2025 - All Right Reserved.</p>
    </div>
  )
}

export default Footer
