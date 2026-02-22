import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartShopping } from '@fortawesome/free-solid-svg-icons'

<FontAwesomeIcon icon={faCartShopping} />
export default function Cart() {
  return (
    <div className='bg-[#fff] rounded-[5px] ml-10'>
       <div className='flex items-center gap-2.5 p-2 '>
                <FontAwesomeIcon icon={faCartShopping} className='w-[22px]'/>
                <h3 className='text-[14px]  font-sans'> Giỏ hàng </h3>
            </div>
    </div>

  )
}


