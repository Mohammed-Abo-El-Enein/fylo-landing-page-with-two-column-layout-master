import React from 'react'

type Props = {}

export default function Card ({}: Props) {
  return (
    <div>


<div className="w-[330px] h-[220px]  flex flex-col  justify-around rounded-2xl bg-white">
              <img src="/icon-quotes.svg" alt="" 
              className="w-[20px] h-[20px] mt-[20px]  ml-[20px] " />

              <p  className="pl-5 pr-4 text-[14px] text-left"
              >Fylo has improved our team productivity by an order of magnitude. Since 
                 making the switch our team has become a well-oiled collaboration machine.
                 </p>

                 <div className="flex flex-row justify-center items-center text-center gap-3  mr-18">

                 <img src="/avatar-testimonial.jpg" alt="" className="rounded-[50%] w-[35px] h-[35px] mb-5  "></img>

                  <div className="flex flex-col text-left mb-[20px] mr-[60px]">
                <h3>Kyle Burton </h3>
                <p className='text-[11px]'> Founder & CEO, Huddle </p>
                </div>
               
                </div>

            </div>


    </div>
  )
}