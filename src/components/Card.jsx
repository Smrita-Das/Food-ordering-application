import React from 'react'
import { AiOutlineThunderbolt } from 'react-icons/ai';

function Card({desc,img,title,type,rating,price}) {
  return (
    <div className=' w-[260px] p-2 rounded-xl hover:shadow-xl '>
      <div className="relative">
          <img className="rounded-3xl " src={img} alt=""  />
          {
            rating >= 4.5 ? <div className="absolute text-sm m-2 px-2 bg-amber-50 text-amber-700 rounded-full bottom-0">Best seller</div> : ''
          }
      </div>
      <div className="flex justify-between items-center">
            <p className="font-bold mt-1">{title}</p>
            <span className={type == 'veg' ? 'h-3 w-3 bg-green-500 rounded-full' : 'h-3 w-3 bg-red-500 rounded-full'}></span>
      </div>
      <p className="text-sm text-neutral-500">{desc}</p>
      <button onClick={()=>{
        alert(`You have ordered ${title}`)
      }} className="text-sm bg-amber-600 text-white px-2 py-1 mt-1 rounded-full ">Order Now!</button>
      
        {
          price >=250 ? <div className="flex gap-2 items-center mt-1"><p className="text-sm text-green-700"><AiOutlineThunderbolt/></p><p className="text-sm text-green-700">Free Delivery</p></div> : ''
        }
      
    </div>
  )
}

export default Card;



