import React from 'react'

const Button = ({ label, iconURL, bgColor, borderColor, textColor, fullWidth }) => {

  return (

     <button 
     
      className={`

            cursor-pointer
            flex justify-center items-center gap-2 
            px-7 py-4 border font-montserrat text-lg 
            leading-none shadow-xl
            ${ bgColor ? bgColor : 'bg-coral-red' }
            ${ borderColor ? borderColor : 'border-coral-red' }
            ${ textColor ? textColor : 'text-white' } 
            rounded-full 
            ${ fullWidth && 'w-full' } 
            hover:opacity-90 active:scale-95 hover:scale-103
            dir duration-100


      `}

      > 

        { label } 

       {iconURL && <img src={iconURL} alt="icon" className='ml-2 rounded-full w-5 h-5' /> }

    </button>

  )
}

export default Button