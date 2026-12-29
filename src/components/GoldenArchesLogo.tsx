interface GoldenArchesLogoProps {
  className?: string
  showWordmark?: boolean
  color?: string
}

export function GoldenArchesLogo({
  className = 'w-10 h-10',
  showWordmark = false,
  color = '#FFC72C',
}: GoldenArchesLogoProps) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 120 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Arcos Dourados do Méqui"
      >
        <path
          d="M12 92C12 44 25 12 40 12C50 12 56 32 60 56C64 32 70 12 80 12C95 12 108 44 108 92H92C92 52 84 26 78 26C71 26 67 52 67 86H53C53 52 49 26 42 26C36 26 28 52 28 92H12Z"
          fill={color}
        />
      </svg>
      {showWordmark && (
        <span className="font-display text-2xl tracking-tight text-white leading-none">
          MÉQUI
        </span>
      )}
    </div>
  )
}
