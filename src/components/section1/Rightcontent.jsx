import React from 'react'
import RightCard from './RightCard'

const Rightcontent = (props) => {
  return (
    <div className=' w-3/4 h-[70vh] ml-6 flex flex-nowrap overflow-x-auto'>
{props.users.map(function(elem){
return <RightCard img={elem.img} />
})}
    </div>
  )
}

export default Rightcontent