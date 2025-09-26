import React from 'react'

import { footerLogo } from '../assets/images'
import { footerLinks, socialMedia } from '../constants'
import { copyrightSign } from '../assets/icons'


const Footer = () => {



  return (

    <footer className='max-contaiuner text-shadow-lg'>

      <div className="flex justify-between items-start gap-20 flex-wrap max-lg:flex-col">

        <div className="flex flex-col items-start">

          <a href="/"> <img src={footerLogo} alt="" width={150} height={46}/> </a>

          <p className='mt-6 text-base leading-7 font-montserrat text-white sm:max-w-sm'> Get shoes ready for the new term at your nearest Nike store. Find Your perfect Size In Store. Get Rewards</p>


          <div className="flex items-center gap-5 mt-8">

            {socialMedia.map((icon) => (

              <div className="flex justify-center items-center w-12 h-12 bg-white rounded-full hover:scale-105 duration-75 cursor-pointer">


                <a href={icon.link}> <img src={icon.src} alt={icon.alt} width={24} height={24}/> </a> 

              </div>

            ))}


          </div>

        </div>

        <div className="flex flex-1 justify-between lg:gap-10 gap-20 flex-wrap">

          {footerLinks.map((section) => (

            <div key={section} className="">

              <h4 className='text-white font-montserrat text-2xl leading-normal font-medium mb-6'> {section.title} </h4>

              <ul>
                {section.links.map((link) => (

                  <li key={link.name} className='mt-3 text-gray-300 font-montserrat text-base leading-normal hover:text-gray-500'>

                    <a> {link.name} </a>

                  </li>

                ))}
              </ul>

            </div>

          ))}

        </div>

      </div>


      <div className="flex justify-between text-gray-200 mt-24 max-sm:flex-col max-sm:items-center">


        <div className="flex flex-1 justify-start items-center gap-2 font-montserrat cursor-pointer">

          <img src={copyrightSign} alt="copyright" width={20} height={20} className='rounded-full m-0'/>

          <p className='text-base leading-normal'> 2025 Nike, Inc. All Rights Reserved </p>

        </div>

        <p className='font-montserrat cursor-pointer'>Terms & Conditions</p>

      </div>

    </footer>

  )
}

export default Footer