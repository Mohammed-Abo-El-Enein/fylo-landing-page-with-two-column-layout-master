import React from 'react'

type Props = {
  src: string
  alt: string
  cn?:string
}

export default function Img({ src, alt , cn}: Props) {
  return( 
  <img className={`ml-[0px] ${cn} `}src={src} alt={alt} />
  )
}