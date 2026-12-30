import { useEffect } from 'react'

/**
 * While a product page is open on a phone, the Buy Now bar is fixed to the bottom of the screen.
 * This flag makes the page (and cookie banner, toasts) leave room for it (see html[data-pdp] in index.css).
 */
export default function useProductDock() {
  useEffect(() => {
    const root = document.documentElement
    root.dataset.pdp = '1'
    return () => {
      delete root.dataset.pdp
    }
  }, [])
}
