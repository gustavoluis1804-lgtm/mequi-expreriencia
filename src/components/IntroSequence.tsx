import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Volume2 } from 'lucide-react'

interface IntroSequenceProps {
  onComplete: () => void
}

export function IntroSequence({ onComplete }: IntroSequenceProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isClosing, setIsClosing] = useState(false)
  const [videoError, setVideoError] = useState(false)
  const [playbackBlocked, setPlaybackBlocked] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete()
    }
  }, [onComplete])

  useEffect(() => {
    if (!isClosing) return

    const timeout = window.setTimeout(onComplete, 550)
    return () => window.clearTimeout(timeout)
  }, [isClosing, onComplete])

  const closeIntro = () => setIsClosing(true)

  const playWithSound = () => {
    const video = videoRef.current
    if (!video) return

    video.play()
      .then(() => setPlaybackBlocked(false))
      .catch((error: unknown) => {
        console.error('Não foi possível iniciar o vídeo com áudio.', error)
        setPlaybackBlocked(true)
      })
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isClosing ? 0 : 1, scale: isClosing ? 1.02 : 1 }}
      transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black"
      role="dialog"
      aria-modal="true"
      aria-label="Introdução do Méqui"
    >
      <video
        ref={videoRef}
        src="/intro-video.mp4"
        autoPlay
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onEnded={closeIntro}
        onCanPlay={(event) => {
          event.currentTarget.play()
            .then(() => setPlaybackBlocked(false))
            .catch(() => setPlaybackBlocked(true))
        }}
        onPlaying={() => setPlaybackBlocked(false)}
        onError={(event) => {
          console.error('Não foi possível carregar o vídeo de introdução.', event.currentTarget.error)
          setVideoError(true)
        }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"
      />

      {playbackBlocked && !videoError && (
        <div className="relative z-10 flex flex-col items-center gap-3 text-center text-white">
          <p className="rounded-full bg-black/65 px-4 py-2 text-sm backdrop-blur-md">
            Toque para iniciar a introdução com som
          </p>
          <button
            type="button"
            onClick={playWithSound}
            className="inline-flex items-center gap-2 rounded-full bg-[#FFC72C] px-6 py-3 text-sm font-extrabold text-[#151515] shadow-xl transition-colors hover:bg-white"
          >
            <Volume2 className="h-4 w-4" />
            Ativar som e iniciar
          </button>
        </div>
      )}

      {videoError && (
        <div className="relative z-10 rounded-2xl border border-white/20 bg-black/75 p-6 text-center text-white shadow-2xl backdrop-blur-md">
          <p className="mb-4 text-sm">Não foi possível carregar o vídeo de abertura.</p>
          <button
            type="button"
            onClick={closeIntro}
            className="rounded-full bg-[#FFC72C] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#151515]"
          >
            Continuar para o site
          </button>
        </div>
      )}

      {!videoError && (
        <button
          type="button"
          onClick={closeIntro}
          data-cursor="PULAR"
          className="absolute bottom-8 right-6 z-20 rounded-full border border-white/50 bg-black/45 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md transition-colors hover:border-[#FFC72C] hover:bg-[#FFC72C] hover:text-[#151515] sm:right-10"
        >
          Pular Intro
        </button>
      )}
    </motion.div>
  )
}
