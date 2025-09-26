import React, { useRef, useEffect } from 'react'

const ImgCard = ({ img, name = "",  close }) => {

    // const hide = useRef();

        

    // useEffect(() => {

    //     const body = document.querySelector('body')
    //     const h = document.querySelector('.hide')

    //     const hide = h.classList.add('hidden')

    //     setTimeout(() => {
            
    //         body.addEventListener('click', hide)


    //     }, 500)


        


    // },[])

    const handelClose = (e) => {

        if (e.target === e.currentTarget) {

            close()

        }


    }


  return (


        

    <div onClick={handelClose} className='hide cursor-pointer w-[100vw] h-[100vh] flex bg-black/80 fixed top-0 left-0 flex  justify-center items-center z-9999'>


        <div className={` bg-white/30 ${name ? 'h-[95vh] ' : 'h-[80vh] '} cursor-default w-[70vw] flex flex-col justify-center items-center rounded-2xl shadow-2xl`}>
       
                
                {name && (
                    <h1 className='mb-[8%] text-2xl font-semibold font-montserrat text-shadow-lg'>{name}</h1>
                )}
                
                
                <img 

                    src={img} 
                    alt="img" 
                    className={` mx-auto  ${name ? 'h-[65vh]' : 'h-[70vh]'} `}
                
                />


        </div>



    </div>




  )


}

export default ImgCard