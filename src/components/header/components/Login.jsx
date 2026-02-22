import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
export default function Login() {
  return (
   <div>
        <div className='bg-[#fff] rounded-[5px] ml-10 flex items-center gap-2.5 p-2'>
            <FontAwesomeIcon icon={faUser}  className='w-[18px]' />
             <h3 className='text-[14px]  font-sans'> Đăng Nhập<picture></picture> </h3>
        </div>
   </div>
  )
}

