import { useState } from 'react'
import type { ReactNode, MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const MotionLink = motion.create(Link)

interface MagneticButtonProps {
  children: ReactNode
  onClick?: () => void
  className?: string
  variant?: 'yellow' | 'red' | 'outline' | 'dark'
  cursorLabel?: string
  type?: 'button' | 'submit' | 'reset'
  to?: string
  href?: string
  target?: string
  rel?: string
}

export function MagneticButton({
  children,
  onClick,
  className = '',
  variant = 'yellow',
  cursorLabel = 'VER',
  type = 'button',
  to,
  href,
  target,
  rel,
}: MagneticButtonProps) {
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22
    setPos({ x, y })
  }

  const handleMouseLeave = () => setPos({ x: 0, y: 0 })

  const variants = {
    yellow:
      'bg-[#FFC72C] text-[#151515] hover:bg-white shadow-[0_12px_32px_rgba(255,199,44,0.28)]',
    red:
      'bg-[#DA291C] text-white hover:bg-[#FFC72C] hover:text-[#151515] shadow-[0_12px_32px_rgba(218,41,28,0.35)]',
    dark:
      'bg-[#151515] text-white hover:bg-[#FFC72C] hover:text-[#151515]',
    outline:
      'border-2 border-white/40 text-white hover:border-[#FFC72C] hover:text-[#FFC72C] bg-transparent',
  }

  const classNames = `inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC72C] ${variants[variant]} ${className}`
  const motionProps = {
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    animate: { x: pos.x, y: pos.y },
    transition: { type: 'spring' as const, stiffness: 280, damping: 20, mass: 0.3 },
    whileTap: { scale: 0.96 },
    className: classNames,
    'data-cursor': cursorLabel,
  }

  if (to) {
    return (
      <MotionLink to={to} onClick={onClick} {...motionProps}>
        {children}
      </MotionLink>
    )
  }

  if (href) {
    return (
      <motion.a href={href} target={target} rel={rel} onClick={onClick} {...motionProps}>
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      {...motionProps}
    >
      {children}
    </motion.button>
  )
}
