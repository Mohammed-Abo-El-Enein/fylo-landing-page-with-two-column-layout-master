import React from 'react'

type Props = {
  h1? :string
  h2?: string
  h3?: string
  h4?: string
  cn?: string
  span?:string
  hs?:string
}

export default function H({h1,h2, h3, h4, cn ,span,hs}: Props) {
  return (
    <div>
      <h1 className={`items-center ml-[20px] mr-[15px] mb-[15px] text-[35px] leading-tight  ${cn}`}>{h1} </h1>
  <h2 className= {` ml-[50px] mr-[15px] text-[27px]  ${cn}`  }     >{h2}   <span className='text-[var(--Soft-violet-accent)]'>{span}</span> {hs}</h2>
  <h3 className={`    text-[20px]  ${cn}`}>{h3}</h3>

  </div>
  
)
}
//  return <></>