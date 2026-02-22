import React from 'react'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function Search() {
  return (
   <div>
        <div className='flex items-center gap-1.5 bg-[#fff] rounded-[5px] p-2'>
            <FontAwesomeIcon icon={faMagnifyingGlass} className='w-[20px] text-black'/>
            <input 
               
                type="text" 
                placeholder='Bạn muốn mua gì hôm nay?'
                className=' w-60 inline-block  font-sans'     
                
           />
        </div>
   </div>
  )
}

