import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLenisInstance } from './SmoothScroll/SmoothScroll'

export default function ScrollToTop() {
  const { pathname } = useLocation()
  const lenis = useLenisInstance()

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, lenis])

  return null
}
