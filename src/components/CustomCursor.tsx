import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [label, setLabel] = useState('')
  const [visible, setVisible] = useState(false)

  const cursorX = useSpring(-100, { stiffness: 420, damping: 32, mass: 0.4 })
  const cursorY = useSpring(-100, { stiffness: 420, damping: 32, mass: 0.4 })

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!isFinePointer || prefersReduced) return

    setEnabled(true)

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!visible) setVisible(true)
    }

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const interactive = target?.closest('a, button, [data-cursor]')
      if (interactive) {
        setHovered(true)
        setLabel(interactive.getAttribute('data-cursor') || '')
      } else {
        setHovered(false)
        setLabel('')
      }
    }

    const handleLeave = () => setVisible(false)

    window.addEventListener('mousemove', handleMove)
    document.addEventListener('mouseover', handleOver)
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseover', handleOver)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [cursorX, cursorY, visible])

  if (!enabled || !visible) return null

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[120] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full mix-blend-normal"
      style={{ x: cursorX, y: cursorY }}
      animate={{
        width: hovered ? (label ? 76 : 44) : 16,
        height: hovered ? (label ? 76 : 44) : 16,
        backgroundColor: hovered ? '#FFC72C' : '#FFFFFF',
        opacity: hovered ? 0.96 : 0.78,
        border: hovered ? '2px solid #151515' : '0px solid transparent',
      }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {label && hovered && (
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#151515]">
          {label}
        </span>
      )}
    </motion.div>
  )
}
