'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { WHATSAPP_URL } from './site-data'

export function FloatingButtons() {
  const [formVisible, setFormVisible] = useState(false)

  useEffect(() => {
    const mobileViewport = window.matchMedia('(max-width: 639px)')
    const forms = Array.from(document.querySelectorAll('form'))

    const updateVisibility = () => {
      const hasVisibleForm = forms.some((form) => {
        const bounds = form.getBoundingClientRect()
        return bounds.top < window.innerHeight && bounds.bottom > 0
      })
      setFormVisible(mobileViewport.matches && hasVisibleForm)
    }

    const observer = new IntersectionObserver(updateVisibility)
    forms.forEach((form) => observer.observe(form))
    mobileViewport.addEventListener('change', updateVisibility)
    window.addEventListener('resize', updateVisibility, { passive: true })
    updateVisibility()

    return () => {
      observer.disconnect()
      mobileViewport.removeEventListener('change', updateVisibility)
      window.removeEventListener('resize', updateVisibility)
    }
  }, [])

  if (formVisible) return null

  return (
    <div className="fixed bottom-20 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/20 ring-4 ring-background/90 transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 motion-reduce:transition-none"
      >
        <Image
          src="/images/whatsapp-icon.png"
          alt=""
          width={56}
          height={56}
          className="size-14 rounded-full object-cover"
        />
      </a>
    </div>
  )
}
