import { ArrowUpRight } from 'lucide-react'
import { INSTITUTIONAL_PAGES } from '../data/ecosystem'
import { MagneticButton } from '../components/MagneticButton'

interface InstitutionalPageProps {
  slug: string
}

export function InstitutionalPage({ slug }: InstitutionalPageProps) {
  const page = INSTITUTIONAL_PAGES[slug] || INSTITUTIONAL_PAGES['quem-somos']
  const isYellow = page.accent === 'yellow'
  const bg =
    page.accent === 'red'
      ? 'bg-[#DA291C]'
      : page.accent === 'yellow'
      ? 'bg-[#FFC72C] text-[#151515]'
      : 'bg-[#151515]'

  return (
    <div className={`min-h-screen ${bg} ${isYellow ? 'text-[#151515]' : 'text-white'} pt-28 sm:pt-36 pb-24`}>
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className={`text-[11px] font-extrabold uppercase tracking-[0.28em] ${isYellow ? 'text-[#DA291C]' : 'text-[#FFC72C]'}`}>
              {page.eyebrow}
            </span>
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl uppercase mt-3 leading-[0.88]">
              {page.title}
            </h1>
            <p className={`mt-6 max-w-2xl text-base sm:text-lg leading-relaxed ${isYellow ? 'text-[#151515]/80' : 'text-white/85'}`}>
              {page.subtitle}
            </p>
            <div className="mt-8">
              <MagneticButton
                href={page.ctaUrl}
                target="_blank"
                rel="noreferrer"
                variant={isYellow ? 'dark' : 'yellow'}
              >
                {page.ctaLabel}
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[2.2rem] overflow-hidden border border-white/15 shadow-2xl aspect-[4/3]">
              <img src={page.image} alt={page.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {page.sections.map((sec) => (
            <div
              key={sec.heading}
              className={`rounded-[2rem] border p-8 ${isYellow ? 'border-[#151515]/15 bg-white/55' : 'border-white/15 bg-black/25'}`}
            >
              <h2 className="font-display text-3xl uppercase">{sec.heading}</h2>
              <p className={`mt-3 text-sm sm:text-base leading-relaxed ${isYellow ? 'text-[#151515]/80' : 'text-white/80'}`}>
                {sec.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
