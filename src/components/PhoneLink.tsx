'use client'

import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react'
import { reportPhoneConversion } from '@/lib/gtag'

type PhoneLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href: string
  children: ReactNode
}

const TRACKED_CALL = 'tel:8050035925'

export default function PhoneLink({ href, onClick, children, ...rest }: PhoneLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event)
    if (event.defaultPrevented) return
    // Ads are for Child Central. Only that number should count as a call conversion.
    if (href.replace(/\s/g, '') !== TRACKED_CALL) return
    event.preventDefault()
    reportPhoneConversion(href)
  }

  return (
    <a href={href} {...rest} onClick={handleClick}>
      {children}
    </a>
  )
}
