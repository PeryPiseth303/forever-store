import React from 'react'
import {assets} from '../assets/assets'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between py-2 px-[4%]'>
        <img className='w-[max(10%,80px)]' src={assets.logo} alt="" />
        <button className='text-white bg-gray-600 px-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm'>Logut</button>
    </div>
  )
}

export default Navbar