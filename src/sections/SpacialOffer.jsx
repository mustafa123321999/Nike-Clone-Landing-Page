import React from 'react'
import { Button } from '../components';

import { offer } from '../assets/images';
import { arrowRight } from '../assets/icons'


const SpacialOffer = () => {

  return (
    <section id='about-us' className='flex justify-wrap items-center max-xl:flex-col-reverse gap-10 max-container justify-center items-center'>


      <div className="flex flex-1"> 

        <img src={offer} alt=""  width={773} height={687} className='object-contain w-full rounded-2xl border-l-2 border-b-2 '/>


      </div>


      <div className="flex flex-1 flex-col justify-center items-center text-shadow-lg">

        <h2 className='font-palanquin text-4xl capitalize font-bold lg:max-w-lg'>

          <span className='text-coral-red'> Special </span> Offer
             
        </h2>

        <h1 className='flex flex-col justify-center items-center rounded-2xl shadow-xl p-6 '>

          <p className='mt-4 lg:max-w-lg info-text'> 

            "Embark on a shopping journey that redefines your experience with unbeatable deals. From premier selections to incredible savings, we offer unparalleled value that sets us apart.
          
          </p>

          <p className='mt-6 lg:max-w-lg info-text'> 

            Navigate a realm of possibilities designed to fulfill your unique desires, surpassing the loftiest expectations. Your journey with us is nothing short of exceptional.
          
          </p>

        </h1>

        <div className="mt-11 flex flex-wrap gap-4 justify-center items-center"> 

            <Button  label="Shop now" iconURL={arrowRight}/>

            <Button  
              label="Learn more" 
              bgColor="bg-white"
              borderColor="border-slate-gray"
              textColor="text-slate-gray"
              
            />
        
        </div>

      </div>


    </section>

  )
}

export default SpacialOffer