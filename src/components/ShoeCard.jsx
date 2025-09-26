const ShoeCard = ({ imgURL, changeBigShoeImg, bigShoeImg }) => {


    const handelClick = () => {

        if( bigShoeImg !== imgURL.bigShoeImg ) {

            changeBigShoeImg(imgURL.bigShoe)

        }

    }

  return (

    <div 
      
        className={`
            cursor-pointer border-2 rounded-xl ${bigShoeImg ===  imgURL.bigShoe ? 
            'border-coral-red scale-103' : 
            'border-transparent' } 
            cusror-pointer max-sm:flex-1 dir 
            shadow-lg hover:shadow-2xl transition-shadow duration-300

            bg-[#c1c4de] hover:border-red-300 hover:scale-101

            
        `}


        onClick={handelClick}
    
    >

        <div className="flex justify-center items-center bg-card bg-center bg-cover sm:w-40
        sm:h-40 rounded-xl max-sm:p-4 dir ">

            <img 

                src={imgURL.thumbnail} 
                alt="showColaction" 
                width={127} 
                height={103} 
                className='object-contain dir' 

            />

        </div>

    </div>

  )
}

export default ShoeCard