import React from 'react'
import H1 from './H1'
import TextP from './TextP'
import Card from './Card'

const Banner = () => {
   
  return (
    <section className='p-5 lg:flex justify-between'>
        <div className='lg:w-2/5 '>
        <H1/>
       <TextP/>
       </div>

       <div className='lg:w-1/2 flex gap-2.5 overflow-x-auto mt-20 lg:mt-0'>
<Card/>
       </div>
    </section>
  )
}
export default Banner