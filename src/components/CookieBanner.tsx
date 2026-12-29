import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Cookie } from 'lucide-react'

const STORAGE_KEY = 'mequi_cookie_consent'

export function CookieBanner() {
  const [visible, setVisible] = useState(() => {
    try {
      return !localStorage.getItem(STORAGE_KEY)
    } catch {
      return false
    }
  })

  const dismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'dismissed')
    } catch {
      // ignore storage errors
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Consentimento de cookies"
      className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-lg z-[85] rounded-2xl border border-white/15 bg-[#191919]/96 backdrop-blur-xl p-5 shadow-2xl"
    >
      <div className="flex items-start gap-3">
        <Cookie className="w-5 h-5 text-[#FFC72C] shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-bold text-white">Sua privacidade em primeiro lugar</p>
          <p className="text-xs text-white/70 mt-1 leading-relaxed">
            Este site usa apenas armazenamento local essencial e não carrega cookies de análise ou personalização. Saiba mais em{' '}
            <Link to="/cookies" className="text-[#FFC72C] underline">
              Preferências de Cookies
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={dismiss}
              className="rounded-full bg-[#FFC72C] px-4 py-2 text-[11px] font-extrabold uppercase tracking-wider text-[#151515] hover:bg-white transition-colors cursor-pointer"
            >
              Entendi
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
