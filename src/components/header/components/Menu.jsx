import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons'
export default function Menu() {
  return (
    <div className='bg-[#fff] rounded-[5px] ml-10'>
        <div className='p-2 flex items-center gap-2 cursor-pointer'>
            <FontAwesomeIcon icon={faBars} className='w-[20px]' />
            <h3 className='text-[14px] font-sans'> Danh Mục </h3>
        </div>
           

    </div>
  )
}

