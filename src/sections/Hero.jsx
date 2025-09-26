import React, { useState } from 'react'

import { Button }  from '../components'  
import { ShoeCard }  from '../components'

import { arrowRight } from '../assets/icons'
import { shoes, statistics } from '../constants'

import { bigShoe1 } from '../assets/images'

const Hero = () => {

  const [ bigShoeIMg, setBigShoeImg ] = useState(bigShoe1)


  return (

    <section id='home' className='w-full flex xl:flex-row justify-center min-h-screen flex-col gap-10 max-container'>

      <div className="relative xl:w-2/5 flex flex-col justify-center items-center w-full max-lg:padding-x pt-28">
        
        <p className='text-2xl max-sm:text-1xl font-montserrat
          font-semibold text-shadow-lg'>
          
          Our <span className='text-coral-red' > Summer </span> collections

        </p>

        <h1 className='!max-sm:text-4xl min-sm:text-8xl [@media(min-width:1280px)_and_(max-width:1660px)]:ml-[19rem] min-[1660px]:ml-15 text-center mt-10 text-shadow-lg font-palanquin max-sm:text-[72px] max-sm:leading-[82px] font-bold '>

          <span className='xl:bg-white xl:whitespace-nowrap relative z-10 pr-15 pl-5 xl:shadow-xl xl:rounded-[2.5rem]'> The New Arrival </span> <br />
          
          <span className=' xl:shadow-xl xl:rounded-[1.2rem] [@media(min-width:1280px)_and_(max-width:1660px)]:pr-60 pr-5 pl-5'>

            <span className='text-coral-red inline-block mt-5'> Nike </span> Shoes

          </span>

             
        </h1>

        <p className='text-center min-[1660px]:ml-10 font-montserrat font-semibold text-shadow-sm text-slate-gray text-lg leading-8 mt-16 xl:mt-18 mb-8 xl:mb-10 sm:max-w-sm'> 

            Discover stylish Nike arrivals, quality comfort, and innovation for your active life. 

        </p>

        <Button  label="Shop now" iconURL={arrowRight} />

        <div className="flex justify-center items-center flex-wrap w-full mt-12 xl:mt-20  gap-12 xl:gap-16">

          { statistics.map(( stat ) => (

            

            <div className="text-shadow-lg" key={stat.label}>

              <p className='text-4xl font-palanquin font-bold text-black'>{stat.value}</p>                 
              <p className='leading-7 font-montserrat text-slate-gray'>{stat.label}</p>

            </div>

          )) }

        </div>

        
      
      </div>


      <div className="relative flex-1 flex justify-center items-center xl:min-h-screen
       max-xl:py-40 bg-primary bg-hero bg-cover bg-center rounded-[5rem] mt-12 xl:mt-20 shadow-xl 
       border-2 border-coral-red">

        <img 
          src={bigShoeIMg} 
          alt="shoe collaction" 
          width={610} 
          height={540} 
          className='object-contain relative z-10 ' 
        />

        <div className="flex sm:gap-6 gap-4 absolute -bottom-[5%] sm:left-[10%] max-sm:px-6 ">

          {shoes.map((shoe, index) => (

            <div key={index} className="">

              <ShoeCard 
                imgURL={shoe} 
                changeBigShoeImg = {(shoe) => { setBigShoeImg(shoe)}}
                bigShoeImg = {bigShoeIMg}
              />

            </div>

          ))}

        </div>

      </div>

    </section>

  )
}


export default Hero;



