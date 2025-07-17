import React from 'react'

type Props = {
    cn?:string
}

export default function Input({cn}: Props) {
  return (
    <div>
        <input type="email" placeholder='Enter your email address'
        className={`w-[295px] h-[40px]  outline-solid
         border-[var(--Very-Dark-Blue)]  rounded-[3px]  ${cn}`} /> 
    </div>
  )
}