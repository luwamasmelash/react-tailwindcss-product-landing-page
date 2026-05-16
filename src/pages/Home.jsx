import React from 'react'
import Image from '../assets/shirt.jpg'

export const Home = () => {
  return (
    <div className='flex flex-col md:flex-row md:space-x-6 items-center justify-between h-[calc(100vh-4rem)]'>
        <div className='md:w-1/2 text-center md:text-left'>
            <h1 className='text-3xl md:text-4xl lg:text-6xl font-bold mb-4 font-serif'>Ultimate Comfort Premium Cotton Shirt</h1>
            <p>Discover the ultimate in comfort and style with our Premium Cotton Shirt.
                Made from 100% high-quality cotton, this shirt is designed to offer an 
                unparalleled soft touch and breathability.
            </p>
            <div className=''>
                <button className='bg-sky-600  text-amber-300 border border-sky-600 py-2 px-6 font-semibold hover:bg-sky-800'>SHOP NOW</button>
                <button className='bg-white m-10 text-sky-600 py-2 px-6 font-semibold  border border-sky-600 hover:bg-gray-300'>Learn More</button>
            </div>
        </div>
        <div className='md:w-1/2 flex justify-center mt-12 md:mt-0'>
            <img className='h-[500px]' src={Image} alt="" />
        </div>
    </div>
  )
}
