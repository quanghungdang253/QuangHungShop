import React from 'react'
import Image from 'next/image';
import imgShop from "../assets/img/img-shop.png";
export default function TitleIcon() {
  console.log(imgShop);
  return (
    <div>
         <div className='flex items-center gap-1'> 
              <h1 
                className='font-bold  font-sans text-white text-xl '>
                    QuangHungShop
               </h1>
              <Image src={imgShop} alt="" width={40} height={40} className='rounded-xs'/> 
          </div>     
    </div>
  )
}
