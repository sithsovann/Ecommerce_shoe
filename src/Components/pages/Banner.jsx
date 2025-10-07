import React from 'react'
import pic from '../../assets/image/shoe2.png'
const Banner = () => {
  return (
    <div className='w-full lg:h-[91vh] '>
       <div className='w-full h-full flex flex-wrap rounded-b-[20%] shadow-2xl'>
         {/* Detail */}
        <div className='md:w-full lg:w-1/2  h-full flex items-center p-10 lg:p-15  '>
            <div className='space-y-6 flex-col md:justify-center md:items-center '>
                <h1 className='uppercase text-3xl md:text-center lg:text-start md:w-full md:text-6xl font-bold font-serif tracking-widest'>Step Into Style</h1>
              <p className='text-gray-700 uppercase md:text-center lg:text-start text-xl md:text-2xl font-mono '> Discover our latest collection of sneakers, boots, and casual shoes designed for comfort and confidence every step of the way.</p>
              <div className='flex gap-5 md:justify-center lg:justify-start'>
                <button className='py-3 px-7 bg-transparent animate-bounce text-black border rounded-[15px] cursor-pointer hover:bg-black font-bold hover:text-white transition-all duration-300 ease-in-out'>Shop Now</button>
                <button className='py-3 px-7 bg-black text-white rounded-[15px] '>Learn More</button>
              </div>
            </div>
        </div>
        {/* Image */}
        <div className='w-full lg:w-1/2 md:w-full flex md:justify-center  h-full  md:p-15 p-10'>
            <img className='lg:w-full lg:h-full w-full h-full md:w-[70%] md:h-[70%] object-cover ' src="https://i.pinimg.com/1200x/02/09/f5/0209f510493623aee0b3eea35d121605.jpg" alt="" />
        </div>
       </div>
    </div>
  )
}

export default Banner