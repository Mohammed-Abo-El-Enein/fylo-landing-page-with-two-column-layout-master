import React from 'react'

type Props = {
  txt: string
  cn?: string
}

export default function P({ txt, cn }: Props) {
  return (
  <p className={`   text-whitePara  ${cn}`}>{txt}</p>

  )
}