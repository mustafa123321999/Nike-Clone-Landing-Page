import React from 'react'
import { reviews } from '../constants'

import { ReviewCard } from '../components'

const CostumerReviwes = () => {

  return (

    <section className='max-container text-shadow-lg'>


      <h1 className='flex flex-col justify-center items-center text-center'>

        <h3 className='font-palanquin text-center text-4xl font-bold'>

          What Our <span className='text-coral-red'>Customers</span> say?
            
        </h3>

        <p className='info-text m-auto mt-4 max-w-lg text-center border-t-2 border-r-2 rounded-xl shadow-lg border-coral-red p-3 '>

          Hear genuine stories from our satisfied customers about their exceptional experiences with us.

        </p>

      </h1>



      <div className="mt-24 flex flex-1 justify-evenly items-center max-lg:flex-col gap-14">

        {reviews.map((review) => (

          <ReviewCard 
            key={review.CostumerName}
            imgURL={review.imgURL}
            CostumerName={review.customerName}
            rating={review.rating}
            feedback={review.feedback}
          />


        ))}
      
      </div>

    </section>

  )
}

export default CostumerReviwes