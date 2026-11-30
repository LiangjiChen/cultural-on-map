import { useRef } from 'react'
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent, RefObject } from 'react'

export function useMapPan(ref: RefObject<HTMLDivElement | null>) {
  const moved = useRef(false)

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const el = ref.current
    if (!el) return
    if (el.scrollWidth <= el.clientWidth + 1 && el.scrollHeight <= el.clientHeight + 1) return

    const startX = event.clientX
    const startY = event.clientY
    const startLeft = el.scrollLeft
    const startTop = el.scrollTop
    moved.current = false
    el.classList.add('is-panning')

    const handleMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startX
      const dy = moveEvent.clientY - startY
      if (!moved.current && (Math.abs(dx) > 3 || Math.abs(dy) > 3)) moved.current = true
      if (!moved.current) return
      el.scrollLeft = startLeft - dx
      el.scrollTop = startTop - dy
    }
    const handleEnd = () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', handleEnd)
      window.removeEventListener('pointercancel', handleEnd)
      el.classList.remove('is-panning')
      window.setTimeout(() => { moved.current = false }, 0)
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerup', handleEnd)
    window.addEventListener('pointercancel', handleEnd)
  }

  const onClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!moved.current) return
    moved.current = false
    event.preventDefault()
    event.stopPropagation()
  }

  return { onPointerDown, onClickCapture }
}
