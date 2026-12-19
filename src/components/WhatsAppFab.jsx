import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FaChevronRight, FaTimes, FaWhatsapp } from 'react-icons/fa'
import { EMAIL, WHATSAPP_NUMBER } from '../config/site'
import { trackLead } from '../utils/analytics.js'

/**
 * Phone-only WhatsApp button, bottom right. Tapping it opens a short list of the things
 * customers ask about; each row opens WhatsApp with the message already typed.
 * Desktop and tablet keep the "Need help?" assistant (ShopAssistant) in the same corner.
 */

const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

const WhatsAppFab = () => {
  const { pathname } = useLocation()
  // Remember which page the panel was opened on, so it closes by itself when the page changes.
  const [openOn, setOpenOn] = useState(null)
  const open = openOn === pathname

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpenOn(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const onProduct = pathname.startsWith('/product/') || pathname.startsWith('/sprays/')
  const pageLine = typeof window !== 'undefined' ? `${document.title}\n${window.location.href}` : ''

  const options = [
    {
      key: 'choose',
      label: 'Help me choose a Rudraksha',
      text: 'Namaste! I need help choosing the right Rudraksha.',
    },
    {
      key: 'page',
      label: onProduct ? 'Ask about this product' : 'Ask about this page',
      text: `Namaste! I have a question about this:\n${pageLine}`,
    },
    {
      key: 'order',
      label: 'Track or change my order',
      text: 'Namaste! I need help with my order. My order number is: ',
    },
    {
      key: 'gifting',
      label: 'Gifts and bulk orders',
      text: 'Namaste! I would like a quote for gifting or a bulk order.\nWhat I need: \nQuantity: \nCity: \nDate needed: ',
    },
  ]

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close WhatsApp options"
          className="fixed inset-0 z-[24] cursor-default md:hidden"
          onClick={() => setOpenOn(null)}
        />
      )}
      <div className="fixed bottom-[calc(var(--gg-tabbar-offset)+1rem)] right-4 z-[25] md:hidden">
        {open && (
          <div
            id="whatsapp-panel"
            role="dialog"
            aria-label="Chat with Gawri Ganga on WhatsApp"
            className="gg-pop absolute bottom-full right-0 mb-3 w-[min(21rem,calc(100vw-2rem))] origin-bottom-right overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5"
          >
            <div className="flex items-start gap-3 bg-[#075E54] px-4 py-3.5 text-white">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366]">
                <FaWhatsapp className="text-2xl" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="font-heading text-base font-bold leading-tight">Chat with Gawri Ganga</p>
                <p className="mt-0.5 text-xs leading-snug text-white/85">
                  Ask about a bead, a mala or your order. We reply Monday to Saturday.
                </p>
              </div>
            </div>
            <ul className="flex flex-col gap-2 p-3">
              {options.map((option) => (
                <li key={option.key}>
                  <a
                    href={waLink(option.text)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackLead({ source: 'whatsapp_fab', topic: option.key })
                      setOpenOn(null)
                    }}
                    className="flex min-h-12 items-center justify-between gap-3 rounded-2xl bg-stone-50 px-4 py-3 text-sm font-semibold text-stone-800 ring-1 ring-stone-200 active:bg-green-50"
                  >
                    {option.label}
                    <FaChevronRight className="shrink-0 text-xs text-[#128C7E]" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
            <p className="border-t border-stone-100 px-4 py-3 text-center text-xs text-stone-500">
              Prefer email?{' '}
              <a href={`mailto:${EMAIL}`} className="font-semibold text-[#128C7E] underline-offset-2 hover:underline">
                {EMAIL}
              </a>
            </p>
          </div>
        )}
        <button
          type="button"
          onClick={() => setOpenOn(open ? null : pathname)}
          aria-label={open ? 'Close WhatsApp options' : 'Chat with us on WhatsApp'}
          aria-expanded={open}
          aria-controls="whatsapp-panel"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-4 ring-white/70 transition-transform active:scale-95"
        >
          {open ? <FaTimes className="text-xl" aria-hidden /> : <FaWhatsapp className="text-3xl" aria-hidden />}
        </button>
      </div>
    </>
  )
}

export default WhatsAppFab
