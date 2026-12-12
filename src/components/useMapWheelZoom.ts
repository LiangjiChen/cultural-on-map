import { useEffect } from 'react'
import type { Dispatch, RefObject, SetStateAction } from 'react'

export function useMapWheelZoom(
  ref: RefObject<HTMLDivElement | null>,
  setZoom: Dispatch<SetStateAction<number>>,
  focusRef: RefObject<{ x: number; y: number } | null>,
  min = 0.8,
  max = 1.75,
) {
  useEffect(() => {
    const el = ref.current
    if (!el) return

    const handleWheel = (event: WheelEvent) => {
      if (event.shiftKey || Math.abs(event.deltaY) < 1) return
      event.preventDefault()
      const rect = el.getBoundingClientRect()
      focusRef.current = {
        x: (el.scrollLeft + event.clientX - rect.left) / el.scrollWidth,
        y: (el.scrollTop + event.clientY - rect.top) / el.scrollHeight,
      }
      const step = event.deltaY < 0 ? 0.1 : -0.1
      setZoom(value => Math.min(max, Math.max(min, Number((value + step).toFixed(2)))))
    }

    el.addEventListener('wheel', handleWheel, { passive: false })
    return () => el.removeEventListener('wheel', handleWheel)
  }, [ref, setZoom, focusRef, min, max])
}
