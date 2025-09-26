import React from 'react'
import { Button }  from '../components'  
import { shoe8 } from '../assets/images'


const SuperQuality = () => {

  return (
    <section id='about-us' className='flex justify-between items-center max-lg:flex-col gap-10 w-full max-container '>

      <div className="flex flex-1 flex-col text-center items-center">

        <h2 className='font-palanquin text-4xl capitalize font-bold lg:max-w-lg text-shadow-lg'>

          We Provide You
          <span className='text-coral-red'> Super </span> 
          <span className='text-coral-red'> Quality </span> shoes
             
        </h2>

        <h1 className='flex flex-col justify-center items-center rounded-2xl shadow-lg p-3.5 mt-5'>

          <p className='mt-4 lg:max-w-lg info-text rounded-2xl'> 

              Ensuring premium comfort and style, our meticulously crafted footwear is designed to elevate your experience, providing you with unmatched quality, innovation, and a touch of elegance. 

          </p>

          <p className='mt-6 lg:max-w-lg info-text'> Our dedication to detail and excellence ensures your satisfaction </p>



        </h1>


        <div className="mt-11"> 

            <Button  label="View details" />
        
        </div>

      </div>


      <div className="flex-1 flex justify-center items-center ">

        <img src={shoe8} alt="shoe8" width={570} height={522} className='object-contain'/>

      </div>

    </section>

  )

}

export default SuperQuality