'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type PointerEvent as ReactPointerEvent } from 'react'
import { draggedAngle, gestureIntent, nearestStep, showcaseAngle, snapStep, unwrapAngle, wrapIndex } from './showcaseGeometry'

const motionQuery = '(prefers-reduced-motion: reduce)'
function subscribeMotion(callback: () => void) {
  const query = window.matchMedia(motionQuery)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}
type Drag = { id: number; x: number; y: number; angle: number; mode: 'pending' | 'horizontal'; width: number; gap: number }

export function useShowcaseRotation() {
  const [enhanced, setEnhanced] = useState(false)
  const [step, setStep] = useState(0)
  const [announcement, setAnnouncement] = useState(0)
  const reduced = useSyncExternalStore(subscribeMotion, () => window.matchMedia(motionQuery).matches, () => false)
  const viewport = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const angle = useRef(0)
  const targetStep = useRef(0)
  const drag = useRef<Drag | null>(null)
  const frame = useRef<number | null>(null)
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const suppressClick = useRef(false)

  useEffect(() => {
    // Progressive enhancement: without JS/support the six real links form a grid.
    const element = viewport.current
    const initialize = requestAnimationFrame(() => {
      if (CSS.supports('transform-style', 'preserve-3d') && CSS.supports('perspective', '1000px')) setEnhanced(true)
    })
    return () => {
      cancelAnimationFrame(initialize)
      if (frame.current !== null) cancelAnimationFrame(frame.current)
      if (settleTimer.current) clearTimeout(settleTimer.current)
      if (drag.current && element?.hasPointerCapture(drag.current.id)) element.releasePointerCapture(drag.current.id)
      drag.current = null
    }
  }, [])

  const paint = useCallback((nextAngle: number) => {
    angle.current = nextAngle
    ring.current?.style.setProperty('--showcase-rotation', `${nextAngle}deg`)
    const front = wrapIndex(snapStep(nextAngle))
    ring.current?.querySelectorAll<HTMLElement>('[data-showcase-card]').forEach((card, index) => {
      card.dataset.front = String(index === front)
    })
  }, [])

  function currentVisualAngle() {
    if (!ring.current) return angle.current
    const matrix = new DOMMatrixReadOnly(getComputedStyle(ring.current).transform)
    return unwrapAngle(Math.atan2(matrix.m31, matrix.m11) * 180 / Math.PI, angle.current)
  }

  const goTo = useCallback((next: number) => {
    if (frame.current !== null) { cancelAnimationFrame(frame.current); frame.current = null }
    viewport.current?.removeAttribute('data-dragging')
    targetStep.current = next
    paint(-next * showcaseAngle)
    setStep(next)
    if (settleTimer.current) clearTimeout(settleTimer.current)
    // Announce once when snapping settles, never on each drag frame.
    settleTimer.current = setTimeout(() => setAnnouncement(wrapIndex(next)), reduced ? 0 : 460)
  }, [paint, reduced])

  function pointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (!enhanced || reduced || !event.isPrimary || event.button !== 0) return
    if (drag.current) { cancelDrag(); return }
    suppressClick.current = false
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, angle: currentVisualAngle(), mode: 'pending',
      width: ring.current?.offsetWidth || 280, gap: parseFloat(getComputedStyle(event.currentTarget).getPropertyValue('--showcase-gap')) || 76 }
  }

  function pointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const pointer = drag.current
    if (!pointer || pointer.id !== event.pointerId) return
    const dx = event.clientX - pointer.x
    const dy = event.clientY - pointer.y
    if (pointer.mode === 'pending') {
      const intent = gestureIntent(dx, dy)
      if (intent === 'pending') return
      if (intent === 'vertical') { drag.current = null; return }
      pointer.mode = 'horizontal'
      suppressClick.current = true
      if (settleTimer.current) clearTimeout(settleTimer.current)
      // Catch an interrupted arrow transition at its currently painted angle.
      pointer.angle = currentVisualAngle() - draggedAngle(0, dx, pointer.width, pointer.gap)
      event.currentTarget.setAttribute('data-dragging', '')
      event.currentTarget.setPointerCapture(pointer.id)
    }
    const next = draggedAngle(pointer.angle, dx, pointer.width, pointer.gap)
    angle.current = next
    if (frame.current !== null) cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => { frame.current = null; paint(next) })
  }

  function finishDrag(event: ReactPointerEvent<HTMLDivElement>) {
    const pointer = drag.current
    if (!pointer || pointer.id !== event.pointerId) return
    drag.current = null
    if (event.currentTarget.hasPointerCapture(pointer.id)) event.currentTarget.releasePointerCapture(pointer.id)
    if (pointer.mode === 'horizontal') {
      // Commit the last pointer position even if its animation frame was pending.
      const finalAngle = draggedAngle(pointer.angle, event.clientX - pointer.x, pointer.width, pointer.gap)
      if (frame.current !== null) { cancelAnimationFrame(frame.current); frame.current = null }
      paint(finalAngle)
      // Flush the drag transform with transitions disabled before enabling snap.
      ring.current?.getBoundingClientRect()
      goTo(snapStep(finalAngle))
      viewport.current?.focus({ preventScroll: true })
    }
  }

  function cancelDrag() {
    const pointer = drag.current
    drag.current = null
    if (pointer && viewport.current?.hasPointerCapture(pointer.id)) viewport.current.releasePointerCapture(pointer.id)
    if (pointer?.mode === 'horizontal') { suppressClick.current = true; goTo(snapStep(angle.current)) }
  }

  useEffect(() => {
    // Resizing, orientation changes or switching reduced motion cancels an
    // unfinished gesture. CSS recalculates geometry without resetting selection.
    const resetPointer = () => {
      const pointer = drag.current
      drag.current = null
      if (pointer && viewport.current?.hasPointerCapture(pointer.id)) viewport.current.releasePointerCapture(pointer.id)
      if (pointer?.mode === 'horizontal') goTo(snapStep(angle.current))
    }
    window.addEventListener('resize', resetPointer)
    window.addEventListener('blur', resetPointer)
    const query = window.matchMedia(motionQuery)
    query.addEventListener('change', resetPointer)
    return () => { window.removeEventListener('resize', resetPointer); window.removeEventListener('blur', resetPointer); query.removeEventListener('change', resetPointer) }
  }, [goTo])

  return { enhanced, reduced, step, active: wrapIndex(step), announcement, viewport, ring,
    previous: () => goTo(targetStep.current - 1), next: () => goTo(targetStep.current + 1),
    select: (index: number) => { goTo(nearestStep(index, -currentVisualAngle() / showcaseAngle)); viewport.current?.focus({ preventScroll: true }) },
    pointerDown, pointerMove, finishDrag, cancelDrag,
    leaveViewport: () => { if (drag.current?.mode === 'pending') cancelDrag() },
    blockDragClick: () => suppressClick.current,
  }
}
