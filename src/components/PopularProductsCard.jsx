import React, { useState } from 'react'
import { star } from '../assets/icons'
import { ImgCard } from './index'

const PopularProductsCard = ({ imgURL, name, price}) => {

  const [ imgSh, setImgSh ] = useState(null)

  const openImg = (url) => {

    setImgSh(url)

  }

  return (

    <div className='flex flex-1 flex-col w-full max-sm:w-full block'>

      

        <img 

            onClick={() => openImg(imgURL)}
            src={imgURL} 
            alt={name} 
            className='max-sm:w-[200px] max-sm:h-[200px] w-[280px]  h-[100%] 
            hover:scale-[1.035] hover-shadow-2xl duration-150 shadow-xl rounded-2xl border-red-500 hover:border-2
            cursor-pointer bg-[#c1c4de]'
         />

         {imgSh && <ImgCard img={imgSh} name={name} close={() => setImgSh(null)}/>}

        <div className="mt-8 flex justify-start gap-2.5">

            <img src={star} alt="rating" width={24} height={24} />

            <p className='font-montserrat text-xl leading-normal text-slate-gray'>(4.5)</p>

        </div>

        <h3 className='mt-2 text-2xl leading-normal font-semibold font-palanquin'>{name}</h3>
        <p className='mt-2 font-semibold font-montserrat text-coral-red text-2xl leading-normal'>{price}</p>



    </div>

  )
}

export default PopularProductsCard