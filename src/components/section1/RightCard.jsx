import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-100 shrink-0 w-100 m-4 mt-4 overflow-hidden relative'>
        <img className='h-full w-full object-cover  px-3 py-3 overflow-hidden rounded-3xl' src={props.img} alt="" />
  

    </div>
    
    
  )
}

export default RightCard