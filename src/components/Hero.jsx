import React from 'react'
export default function Hero(){
    return(
        <div className='h-[80vh]  flex flex-col justify-center items-center text-center  text-blue-600 bg-hero-pattern bg-cover bg-center'>
            <h1 className='text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg'> welcome to my site

            </h1>
            <p className='text-lg md:text-xl max-w-xl drop-shdow-md'>
                This is a responsive website built with react and tailwindcss,routing
            </p>
            <button className='mt-6 bg-yellow-400 text-black px-6 py-2 rounded-lg'>
                Get started

            </button>



        </div>
    )
}