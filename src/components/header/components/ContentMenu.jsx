import React from 'react'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretRight } from "@fortawesome/free-solid-svg-icons";
import dataMenu from '@/data/data-menu/data-menu'
import { useState } from 'react';
export default function ContentMenu() {
    const [preIndex, setIndex] = useState(null);
    
  return (
   <div>
        <div className='text-[14px] shadow-2xl inline-block p-4'>
            {dataMenu.map(item => {
                return (
                <div className='max-w-[224px] cursor-pointer'>      
                    <div 
                        className='flex items-center content-center mt-2 hover:bg-amber-100 p-1'
                       onMouseEnter={() => setIndex(item.id)} 
                    > 
                         <FontAwesomeIcon icon={item.icon} className='w-[14px]' />
                         <Link href={""} className='ml-2 mr-10'> {item.name}   </Link>  
                         <FontAwesomeIcon icon={faCaretRight} className='w-[8px] ml-auto'/>   
                    </div>

                </div> 
                )
            })}
        </div>
   </div>
  )
}




