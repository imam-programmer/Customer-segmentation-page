import React from 'react'
import Button from './Button'

const Header = () => {
  return (
    <header className='flex justify-between p-5 gap-5'>
        <Button content="Target Audience" bg="black" color="white"/>
        <Button content="Digital Banking platform" bg="#bebebe"/>
    </header>
  )
}

export default Header