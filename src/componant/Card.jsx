import React from 'react'
import Ptag from './Ptag'

const Card = () => {
     let arr=[
        {
            img:"https://img.magnific.com/free-photo/close-up-person-working-alternative-energy_23-2149311495.jpg?semt=ais_hybrid&w=740&q=80",
             text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea natus repellendus ex consequuntur nulla error dolor porro eveniet, similique labore!Ea natus repellendus ex consequuntur nulla error dolor porro eveniet, similique labore!Ea natus repellendus",
             bttext:"Underbanked"

        },
        {
            img:"https://burst.shopifycdn.com/photos/macbook-air-on-desk.jpg?width=1000&format=pjpg&exif=0&iptc=0",
             text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea natus repellendus ex consequuntur nulla error dolor porro eveniet, similique labore!Ea natus repellendus ex consequuntur nulla error dolor porro eveniet, similique labore!Ea natus repellendus",
             bttext:"Underoffice"
        },
        {
            img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoGc_E_pRhC3GAUr_y3UoZUL-AXLvpqXTLnw&s",
             text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea natus repellendus ex consequuntur nulla error dolor porro eveniet, similique labore!Ea natus repellendus ex consequuntur nulla error dolor porro eveniet, similique labore!Ea natus repellendus",
             bttext:"Underwork"
        },
        {
            img:"https://media.istockphoto.com/id/2172317014/photo/happy-hispanic-man-working-on-laptop-at-home.jpg?s=612x612&w=0&k=20&c=9evc002hmjsuha6TiO8OftVTuZIE71Hr3qhmq8vRRH0=",
             text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea natus repellendus ex consequuntur nulla error dolor porro eveniet, similique labore! Ea natus repellendus ex consequuntur nulla error dolor porro eveniet, similique labore!Ea natus repellendus",
             bttext:"Underbanked"
        },
        {
            img:"https://media.istockphoto.com/id/1830126474/photo/portrait-of-a-business-man-sitting-in-an-office.jpg?s=612x612&w=0&k=20&c=jFJl6x5NUZOXEH230n2asejE-vDZ0YtATM0pbfJFTgk=",
            text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea natus repellendus ex consequuntur nulla error dolor porro eveniet, similique labore! Ea natus repellendus ex consequuntur nulla error dolor porro eveniet, similique labore!Ea natus repellendus",
            bttext:"Underbanked"
        }
    ]
  return (
   

<>

{
    arr.map((item,idx)=>{
        return  <div className='sm:w-75 h-125 rounded-2xl w-full relative overflow-hidden shrink-0'>
 <img className='w-full h-full object-cover' src={item.img} alt="" />

 <div className='bg-[rgba(0,0,0,.2)] w-full h-full absolute top-0 pt-10 pl-5 pr-5'>
    <h1 className='h-10 w-10 bg-amber-50 rounded-full text-center leading-10 text-2xl'>{idx+1}</h1>

 <Ptag text={item.text}/>

<div className='flex justify-between items-center mt-5'>
<button className='bg-[#ff000083] pt-1 pb-1 pr-5 pl-5 rounded-2xl text-amber-50 font-medium'>Click me</button>
<i class="fa-solid fa-arrow-down rotate-270 text-amber-50"></i>
</div>
 </div>
</div> 
    })
}
    
</>

  )

  
  
}

export default Card