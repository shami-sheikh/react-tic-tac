import React from 'react'

function OX(e) {
  return (
    <div onClick={e.clicked} className='border w-28 h-28 items-center flex justify-center lg:text-3xl font-serif font-bold'>
   
    <h3> {e.value} </h3>
    </div>
    
  )
}

export default OX
