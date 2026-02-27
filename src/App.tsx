import { Header } from './widgets/Header'
import { useEffect, useRef, useState } from 'react'

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

function ProcessAnimation({ step, progress }: { step: number; progress: number }) {
  const p = clamp(progress, 0, 1)

  if (step === 0) {
    return (
      <svg viewBox="0 0 320 220" className="w-full h-full">
        <rect x="0" y="0" width="320" height="220" rx="24" fill="rgba(255,255,255,0.9)" />
        <path
          d="M70 180 C 115 130, 125 90, 165 40"
          fill="none"
          stroke="rgba(0,0,0,0.65)"
          strokeWidth="7"
          strokeLinecap="round"
          style={{
            strokeDasharray: 210,
            strokeDashoffset: 210 * (1 - p),
          }}
        />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const cx = 178 + (i % 3) * 18 - (i > 5 ? 9 : 0)
          const cy = 84 + Math.floor(i / 3) * 18
          const scale = clamp((p - i * 0.08) * 3.2, 0, 1)
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={7 + scale * 4}
              fill="rgba(0,0,0,0.65)"
              style={{ opacity: scale }}
            />
          )
        })}
        <circle cx="95" cy="160" r="18" fill="rgba(0,0,0,0.08)" style={{ transform: `scale(${0.9 + p * 0.2})`, transformOrigin: '95px 160px' }} />
      </svg>
    )
  }

  if (step === 1) {
    return (
      <svg viewBox="0 0 320 220" className="w-full h-full">
        <rect x="0" y="0" width="320" height="220" rx="24" fill="rgba(255,255,255,0.9)" />
        <rect x="86" y="68" width="148" height="16" rx="8" fill="rgba(0,0,0,0.75)" />
        <rect x="100" y="88" width="120" height="78" rx="12" fill="rgba(0,0,0,0.1)" />
        {[0, 1, 2, 3, 4].map((i) => {
          const drop = clamp((p - i * 0.14) * 2.8, 0, 1)
          const y = 58 + drop * 60
          return <circle key={i} cx={120 + i * 20} cy={y} r={7} fill="rgba(0,0,0,0.7)" />
        })}
        <rect x="112" y={158 - 26 * p} width="96" height={26 * p} rx="8" fill="rgba(0,0,0,0.45)" />
      </svg>
    )
  }

  if (step === 2) {
    return (
      <svg viewBox="0 0 320 220" className="w-full h-full">
        <rect x="0" y="0" width="320" height="220" rx="24" fill="rgba(255,255,255,0.9)" />
        <rect x="94" y="46" width="132" height="128" rx="24" fill="rgba(0,0,0,0.1)" />
        <rect x="105" y={160 - 72 * p} width="110" height={72 * p} rx="14" fill="rgba(0,0,0,0.55)" />
        {[0, 1, 2, 3].map((i) => {
          const bubbleRise = (p * 48 + i * 12) % 52
          return (
            <circle
              key={i}
              cx={124 + i * 24}
              cy={154 - bubbleRise}
              r={4 + ((p + i * 0.15) % 0.7) * 3}
              fill="rgba(255,255,255,0.65)"
            />
          )
        })}
        <rect x="136" y="24" width="48" height="16" rx="6" fill="rgba(0,0,0,0.55)" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 320 220" className="w-full h-full">
      <rect x="0" y="0" width="320" height="220" rx="24" fill="rgba(255,255,255,0.9)" />
      <rect x="50" y="162" width="220" height="10" rx="5" fill="rgba(0,0,0,0.2)" />
      <g style={{ transform: `translateX(${p * 82}px)` }}>
        <rect x="74" y="114" width="38" height="48" rx="14" fill="rgba(0,0,0,0.62)" />
        <rect x="83" y="104" width="20" height="12" rx="5" fill="rgba(0,0,0,0.62)" />
      </g>
      <g style={{ transform: `translateX(${p * 96}px)` }}>
        <rect x="116" y="120" width="68" height="42" rx="8" fill="rgba(0,0,0,0.22)" />
        <line x1="150" y1="120" x2="150" y2="162" stroke="rgba(0,0,0,0.35)" strokeWidth="2" />
      </g>
      <rect x="232" y="114" width="46" height="50" rx="6" fill="rgba(0,0,0,0.12)" style={{ opacity: p }} />
    </svg>
  )
}

function BenefitIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 120 120" className="w-16 h-16">
        <circle cx="60" cy="60" r="44" fill="rgba(0,0,0,0.06)" />
        <path d="M38 70 C 54 48, 70 40, 84 30" stroke="rgba(0,0,0,0.7)" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="78" cy="36" r="8" fill="rgba(0,0,0,0.65)" />
      </svg>
    )
  }

  if (index === 1) {
    return (
      <svg viewBox="0 0 120 120" className="w-16 h-16">
        <rect x="18" y="24" width="84" height="72" rx="14" fill="rgba(0,0,0,0.06)" />
        <rect x="34" y="40" width="52" height="36" rx="10" fill="rgba(0,0,0,0.45)" />
        <circle cx="60" cy="58" r="10" fill="rgba(255,255,255,0.65)" />
      </svg>
    )
  }

  if (index === 2) {
    return (
      <svg viewBox="0 0 120 120" className="w-16 h-16">
        <rect x="34" y="20" width="52" height="18" rx="7" fill="rgba(0,0,0,0.62)" />
        <rect x="26" y="34" width="68" height="64" rx="18" fill="rgba(0,0,0,0.09)" />
        <rect x="36" y="58" width="48" height="30" rx="10" fill="rgba(0,0,0,0.5)" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 120 120" className="w-16 h-16">
      <rect x="18" y="42" width="84" height="44" rx="8" fill="rgba(0,0,0,0.12)" />
      <rect x="26" y="34" width="18" height="52" rx="6" fill="rgba(0,0,0,0.5)" />
      <rect x="50" y="26" width="18" height="60" rx="6" fill="rgba(0,0,0,0.42)" />
      <rect x="74" y="38" width="18" height="48" rx="6" fill="rgba(0,0,0,0.6)" />
    </svg>
  )
}

function App() {
  const processRef = useRef<HTMLElement | null>(null)
  const products = [
    {
      name: 'Citrus Bloom',
      description: 'Bright orange, lemon, and ginger blend with a clean floral finish.',
      volume: '330 ml',
      recommended: 'Morning boost',
      info: 'Cold-pressed. No sugar added.',
      bottleGradient: 'from-[#f9c56e] via-[#f4a74f] to-[#dc7d2e]',
    },
    {
      name: 'Berry Balance',
      description: 'Strawberry, blueberry, and beet juice for a smooth antioxidant profile.',
      volume: '300 ml',
      recommended: 'Post-workout',
      info: 'Rich in vitamin C and polyphenols.',
      bottleGradient: 'from-[#d78ac6] via-[#b764b1] to-[#7f4283]',
    },
    {
      name: 'Green Flow',
      description: 'Celery, cucumber, apple, and mint for a crisp and refreshing taste.',
      volume: '350 ml',
      recommended: 'Midday reset',
      info: 'Hydrating blend with natural minerals.',
      bottleGradient: 'from-[#9fd282] via-[#68b46a] to-[#3d8f57]',
    },
  ]

  const [activeProduct, setActiveProduct] = useState(0)
  const [processProgress, setProcessProgress] = useState(0)
  const [scrollY, setScrollY] = useState(0)
  const product = products[activeProduct]

  const processSteps = [
    {
      title: 'Growing grapes',
      description: 'Selected vines mature naturally until the grapes reach full aroma and balanced sweetness.',
    },
    {
      title: 'Crushing grapes',
      description: 'Fresh grapes are gently crushed to extract pure fruit essence while preserving texture.',
    },
    {
      title: 'Making drink',
      description: 'The extract is blended and refined into a smooth, clean drink with controlled flavor depth.',
    },
    {
      title: 'Bottling & boxing',
      description: 'Final drink is bottled and packed for shipment with consistency checks in each batch.',
    },
  ]

  const benefits = [
    {
      title: 'Pure ingredients',
      description: 'Only fruit-forward ingredients with no artificial flavors or harsh additives.',
    },
    {
      title: 'Cold extraction',
      description: 'Gentle extraction keeps natural aroma and nutrients closer to their original profile.',
    },
    {
      title: 'Balanced taste',
      description: 'Each blend is tuned for clean sweetness, crisp texture, and smooth finish.',
    },
    {
      title: 'Secure packaging',
      description: 'Bottles are sealed and boxed with quality checks for every production batch.',
    },
  ]

  const reviews = [
    {
      name: 'Alina K.',
      role: 'Yoga Coach',
      rating: 5,
      text: 'Citrus Bloom tastes super clean and light. It became my daily pre-session drink.',
    },
    {
      name: 'Marcus D.',
      role: 'Nutrition Advisor',
      rating: 5,
      text: 'Berry Balance has a natural flavor profile with no artificial aftertaste. Very balanced blend.',
    },
    {
      name: 'Nina P.',
      role: 'Product Designer',
      rating: 4,
      text: 'Green Flow is refreshing and not too sweet. Great option for afternoon reset.',
    },
  ]

  useEffect(() => {
    let ticking = false

    const updateProgress = () => {
      setScrollY(window.scrollY)

      if (processRef.current) {
        const rect = processRef.current.getBoundingClientRect()
        const viewport = window.innerHeight
        const start = viewport * 0.85
        const end = -rect.height + viewport * 0.15
        const raw = (start - rect.top) / (start - end)
        setProcessProgress(clamp(raw, 0, 1) * processSteps.length)
      }

      ticking = false
    }

    const onScrollOrResize = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize)

    return () => {
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [processSteps.length])


  return (
    <div className="bg-[#faf9f7] w-full min-h-screen relative overflow-x-hidden">
          {/* Grain overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      <Header activeSection="about" scrollProgress={0} />

      <main className="pt-28 pb-16 px-6 md:px-10 lg:px-16">
        <section className="max-w-[1200px] mx-auto min-h-[650px] border border-black/10 rounded-3xl bg-white/50 backdrop-blur-sm px-6 py-8 md:px-10 md:py-12 lg:px-14">
          <p className="text-xs uppercase tracking-[0.3em] text-black/45 mb-8">Product list</p>

          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="self-start">
              <h2 className="text-4xl md:text-5xl font-light tracking-tight text-black">{product.name}</h2>
              <p className="mt-4 text-black/65 text-base leading-relaxed max-w-[320px]">{product.description}</p>
            </div>

            <div className="flex justify-center">
              <div className="relative w-[180px] md:w-[220px] h-[420px] md:h-[500px]">
                <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[64px] h-[44px] rounded-t-2xl bg-white border border-black/10" />
                <div className="absolute left-1/2 -translate-x-1/2 top-[30px] w-[78px] h-[32px] rounded-2xl bg-white border border-black/10" />

                <div className="absolute left-1/2 -translate-x-1/2 top-[56px] w-full h-[360px] md:h-[430px] rounded-[80px] border border-black/10 bg-white/85 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
                  <div className={`absolute inset-x-[14px] bottom-[14px] top-[130px] rounded-[65px] bg-gradient-to-b ${product.bottleGradient} opacity-95`} />
                  <div className="absolute left-[14px] right-[14px] top-[120px] h-[16px] rounded-full bg-white/45" />
                </div>
              </div>
            </div>

            <div className="self-end md:justify-self-end w-full md:max-w-[260px]">
              <div className="space-y-4 text-sm text-black/70">
                <div>
                  <p className="uppercase tracking-[0.18em] text-black/40 text-xs">Volume</p>
                  <p className="mt-1 text-lg text-black">{product.volume}</p>
                </div>
                <div>
                  <p className="uppercase tracking-[0.18em] text-black/40 text-xs">Recommended</p>
                  <p className="mt-1 text-lg text-black">{product.recommended}</p>
                </div>
                <div>
                  <p className="uppercase tracking-[0.18em] text-black/40 text-xs">Additional info</p>
                  <p className="mt-1">{product.info}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 border-t border-black/10 pt-6">
            <div className="flex items-center gap-2">
              {products.map((item, index) => (
                <button
                  key={item.name}
                  onClick={() => setActiveProduct(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    activeProduct === index ? 'w-8 bg-black' : 'w-2.5 bg-black/25'
                  }`}
                  aria-label={`Select ${item.name}`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setActiveProduct((prev) => (prev - 1 + products.length) % products.length)}
                className="px-5 py-2 rounded-full border border-black/20 text-sm uppercase tracking-wider"
              >
                Prev
              </button>
              <button
                onClick={() => setActiveProduct((prev) => (prev + 1) % products.length)}
                className="px-5 py-2 rounded-full border border-black/20 text-sm uppercase tracking-wider"
              >
                Next
              </button>
            </div>
          </div>
        </section>

        <section id="process" ref={processRef} className="max-w-[1200px] mx-auto mt-12 border border-black/10 rounded-3xl bg-white/45 backdrop-blur-sm px-6 py-8 md:px-10 md:py-12 lg:px-14">
          <p className="text-xs uppercase tracking-[0.3em] text-black/45 mb-8">Process</p>

          <div className="space-y-8 md:space-y-12">
            {processSteps.map((item, index) => {
              const stepProgress = clamp(processProgress - index, 0, 1)
              const parallax = (scrollY % 280) * 0.045 * (index % 2 === 0 ? -1 : 1)
              const description = (
                <div className="rounded-2xl border border-black/10 p-6 md:p-8 bg-white/65">
                  <p className="text-xs uppercase tracking-[0.2em] text-black/40">Step {index + 1}</p>
                  <h3 className="mt-2 text-2xl md:text-3xl font-light tracking-tight text-black">{item.title}</h3>
                  <p className="mt-4 text-black/65 leading-relaxed max-w-[430px]">{item.description}</p>
                </div>
              )

              const visual = (
                <div className="rounded-2xl border border-black/10 p-4 md:p-5 bg-white/65" style={{ transform: `translateY(${parallax}px)` }}>
                  <div className="h-[180px] md:h-[220px]">
                    <ProcessAnimation step={index} progress={stepProgress} />
                  </div>
                </div>
              )

              return (
                <article key={item.title} className="grid md:grid-cols-2 gap-6 md:gap-10 items-center">
                  {index % 2 === 0 ? (
                    <>
                      {description}
                      {visual}
                    </>
                  ) : (
                    <>
                      {visual}
                      {description}
                    </>
                  )}
                </article>
              )
            })}
          </div>
        </section>

        <section id="benefits" className="max-w-[1200px] mx-auto mt-12 border border-black/10 rounded-3xl bg-white/45 backdrop-blur-sm px-6 py-8 md:px-10 md:py-12 lg:px-14">
          <p className="text-xs uppercase tracking-[0.3em] text-black/45 mb-8">Benefits</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 md:gap-6">
            {benefits.map((item, index) => (
              <article key={item.title} className="rounded-2xl border border-black/10 bg-white/65 p-6 flex flex-col gap-4 min-h-[240px]">
                <BenefitIcon index={index} />
                <h3 className="text-xl font-light tracking-tight text-black">{item.title}</h3>
                <p className="text-black/65 leading-relaxed text-sm">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="reviews" className="max-w-[1200px] mx-auto mt-12 border border-black/10 rounded-3xl bg-white/45 backdrop-blur-sm px-6 py-8 md:px-10 md:py-12 lg:px-14">
          <p className="text-xs uppercase tracking-[0.3em] text-black/45 mb-8">Reviews</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {reviews.map((item) => (
              <article key={item.name} className="rounded-2xl border border-black/10 bg-white/65 p-6 flex flex-col min-h-[220px]">
                <div className="flex items-center gap-1 text-black text-sm" aria-label={`${item.rating} stars`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <span key={i} className={i < item.rating ? 'opacity-100' : 'opacity-25'}>
                      ★
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-black/70 leading-relaxed">“{item.text}”</p>

                <div className="mt-auto pt-6">
                  <p className="text-black text-sm font-medium">{item.name}</p>
                  <p className="text-black/50 text-xs uppercase tracking-[0.16em] mt-1">{item.role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer id="contact" className="max-w-[1200px] mx-auto mt-12 border border-black/10 rounded-3xl bg-white/45 backdrop-blur-sm px-6 py-8 md:px-10 md:py-12 lg:px-14">
          <p className="text-xs uppercase tracking-[0.3em] text-black/45 mb-8">Contact</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            <div>
              <h3 className="text-2xl md:text-3xl font-light tracking-tight text-black">PUREESSENCE</h3>
              <p className="mt-3 text-black/65 max-w-[420px] leading-relaxed">
                Reach our team for product support, wholesale requests, and delivery information.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-black/10 bg-white/65 p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-black/45">Email</p>
                <a href="mailto:hello@pureessence.com" className="mt-2 block text-black text-sm hover:opacity-70 transition-opacity">
                  hello@pureessence.com
                </a>
              </div>

              <div className="rounded-2xl border border-black/10 bg-white/65 p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-black/45">Phone</p>
                <a href="tel:+18001234567" className="mt-2 block text-black text-sm hover:opacity-70 transition-opacity">
                  +1 (800) 123-4567
                </a>
              </div>

              <div className="rounded-2xl border border-black/10 bg-white/65 p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-black/45">Address</p>
                <p className="mt-2 text-black text-sm">24 Vine Street, Napa Valley, CA</p>
              </div>

              <div className="rounded-2xl border border-black/10 bg-white/65 p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-black/45">Social</p>
                <div className="mt-2 flex gap-4 text-sm text-black">
                  <a href="#" className="hover:opacity-70 transition-opacity">Instagram</a>
                  <a href="#" className="hover:opacity-70 transition-opacity">X</a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-black/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs uppercase tracking-[0.14em] text-black/45">
            <p>© 2026 PureEssence</p>
            <p>Natural juice studio</p>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
