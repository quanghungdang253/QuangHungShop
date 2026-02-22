import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMap } from '@fortawesome/free-solid-svg-icons'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'



export default function Map() {
  return (
        <div className='bg-[rgb(255,255,255)] rounded-[5px] '>
            <div className='flex items-center gap-1.5 p-2  h-[40px] '>
                    <FontAwesomeIcon icon={faMap} className='w-[20px]'/>
                       <h3 className='text-[14px]  font-sans'>  Tp Hồ Chí Minh    </h3> 
                    <FontAwesomeIcon icon={faCaretDown } className='w-[10px]'/>

            </div>
        </div>
  )
}

