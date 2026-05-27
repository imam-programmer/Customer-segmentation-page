import React from 'react'

const Button = (props) => {
  return (
    <button style={{backgroundColor:props.bg,color:props.color}} className= "md:p-2.5 pt-1 pb-1 pl-2 pr-2  rounded-[10px] uppercase text-[12px] md:text-[16px]">{props.content}</button>
  )
}

export default Button