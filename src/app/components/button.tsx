import React from 'react'

type Props = {
  btn?: string
  cn?:string
  
}

export default function Button({ btn,cn}: Props) {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-4 mt-4">
      
        <button className={`w-[300px] h-[40px] rounded-[5px] text-[azure] border-none
         bg-[var(--Bright-Blue)] hover:opacity-80 transition cursor-pointer   ${cn}`}>
          {btn}
        </button>
     
    </div>
  )
}
