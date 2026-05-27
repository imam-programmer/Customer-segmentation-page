import React from 'react'

const Ptag = (props) => {
    console.log(props)
  return (
    <p className='mt-35  text-amber-50'>{props.text}</p>
  )
}

export default Ptag