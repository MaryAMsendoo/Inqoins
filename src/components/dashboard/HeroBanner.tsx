import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronLeft, ChevronRight, ShieldCheck, Zap, ArrowRight, Lock, TrendingUp } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const cards = [
  {
    id: 1,
    image: '/card1.jpg',
    badge: 'Live Trading',
    badgeIcon: <Zap size={10} />,
    badgeColor: 'bg-blue-500/30 border-blue-400/40 text-blue-200',
    title: 'Buy & Sell Crypto',
    subtitle: 'Instantly',
    body: 'Trade Bitcoin and USDT with your local currency at the best rates in West Africa.',
    cta: <NavLink to='/dashboard/trade'>Start Trading</NavLink>,
    ctaColor: 'bg-blue-500 hover:bg-blue-400',
    accent: 'from-blue-900/80 via-blue-900/50 to-transparent',
  },
  {
    id: 2,
    image: '/card2.jpg',
    badge: 'Risk Assessment',
    badgeIcon: <ShieldCheck size={10} />,
    badgeColor: 'bg-indigo-500/30 border-indigo-400/40 text-indigo-200',
    title: 'Risk Assessment',
    subtitle: '& Privacy Protection',
    body: 'Every transaction is monitored and secured with military-grade encryption.',
    cta: <NavLink to='/about'>Learn More</NavLink>,
    ctaColor: 'bg-indigo-500 hover:bg-indigo-400',
    accent: 'from-indigo-900/80 via-indigo-900/50 to-transparent',
  },
  {
    id: 3,
    image: '/card3.jpg',
    badge: 'KYC Verified',
    badgeIcon: <ShieldCheck size={10} />,
    badgeColor: 'bg-cyan-500/30 border-cyan-400/40 text-cyan-200',
    title: 'Dual Shield',
    subtitle: 'Verification',
    body: 'Two-layer identity protection ensures only you can access your wallet and funds.',
    cta: <NavLink to='/dashboard/verification'>Verify Now</NavLink>,
    ctaColor: 'bg-cyan-500 hover:bg-cyan-400',
    accent: 'from-cyan-900/80 via-cyan-900/50 to-transparent',
  },
  {
    id: 4,
    image: '/card4.jpg',
    badge: 'Secure Vault',
    badgeIcon: <Lock size={10} />,
    badgeColor: 'bg-teal-500/30 border-teal-400/40 text-teal-200',
    title: 'Cold Storage',
    subtitle: 'Security',
    body: 'Your assets are protected in our secure multi-sig vault, insured up to $1M.',
    cta: <NavLink to='/dashboard/settings'>Verify Now</NavLink>,
    ctaColor: 'bg-teal-500 hover:bg-teal-400',
    accent: 'from-teal-900/80 via-teal-900/50 to-transparent',
  },
  {
    id: 5,
    image: '/card5.jpg',
    badge: 'Zero Fees',
    badgeIcon: <TrendingUp size={10} />,
    badgeColor: 'bg-violet-500/30 border-violet-400/40 text-violet-200',
    title: 'Trade Smarter',
    subtitle: 'Not Harder',
    body: 'Real-time rates, zero platform fees, and instant settlement across all trades.',
    cta: <NavLink to='/dashboard/trade'>Trade Free</NavLink>,
    ctaColor: 'bg-violet-500 hover:bg-violet-400',
    accent: 'from-violet-900/80 via-violet-900/50 to-transparent',
  },
]

function SlideText({
  children,
  delay,
  className,
}: {
  children: React.ReactNode
  delay: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function HeroBanner() {
  const [current, setCurrent] = useState(0)
  const dirRef = useRef(1) // 1 = forward (slide from right), -1 = backward (slide from left)
  const [isPaused, setIsPaused] = useState(false)

  const go = (idx: number, dir: number) => {
    dirRef.current = dir
    setCurrent(idx)
  }

  const prev = () => go((current - 1 + cards.length) % cards.length, -1)
  const next = () => go((current + 1) % cards.length, 1)

  useEffect(() => {
    if (isPaused) return
    const id = setInterval(() => {
      dirRef.current = 1
      setCurrent((c) => (c + 1) % cards.length)
    }, 3500)
    return () => clearInterval(id)
  }, [isPaused, current])

  const card = cards[current]
  const dir = dirRef.current

  // Compute concrete pixel values once per render — avoids function-as-variant TS issues
  const enterX = dir > 0 ? '100%' : '-100%'
  const exitX  = dir > 0 ? '-100%' : '100%'

  return (
    <div
      className="relative w-full md:py-4 overflow-hidden rounded-2xl"
      style={{ height: 200 }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={card.id}
          initial={{ x: enterX, opacity: 0.6 }}
          animate={{ x: 0, opacity: 1, transition: { duration: 0.48, ease: [0.32, 0.72, 0, 1] } }}
          exit={{ x: exitX, opacity: 0.6, transition: { duration: 0.38, ease: [0.32, 0.72, 0, 1] } }}
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `url(${card.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          {/* Left-side gradient for text legibility */}
          <div className={`absolute inset-0 bg-gradient-to-r ${card.accent}`} />
          {/* Bottom depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          {/* Text content */}
          <div className="relative z-10 h-full flex flex-col justify-center px-5 sm:px-8 max-w-[68%] sm:max-w-[55%]">

            <SlideText delay={0.05}>
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-bold mb-3 ${card.badgeColor}`}>
                {card.badgeIcon}
                {card.badge}
              </span>
            </SlideText>

            <SlideText delay={0.12} className="text-white font-black text-lg sm:text-2xl leading-tight font-display">
              {card.title}
              <br />
              <span className="text-white/75">{card.subtitle}</span>
            </SlideText>

            <SlideText delay={0.18} className="hidden sm:block text-white/60 text-xs mt-2 leading-relaxed line-clamp-2">
              {card.body}
            </SlideText>

            <SlideText delay={0.24}>
              <button className={`mt-3 inline-flex items-center gap-1.5 ${card.ctaColor} text-white text-xs font-bold px-3.5 py-2 rounded-lg transition-colors border-none cursor-pointer`}>
                {card.cta} <ArrowRight size={12} />
              </button>
            </SlideText>

          </div>
        </motion.div>
      </AnimatePresence>

      {/* Prev */}
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-black/30 hover:bg-black/55 border border-white/15 flex items-center justify-center text-white/80 hover:text-white transition-all cursor-pointer backdrop-blur-sm"
      >
        <ChevronLeft size={14} />
      </button>

      {/* Next */}
      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-black/30 hover:bg-black/55 border border-white/15 flex items-center justify-center text-white/80 hover:text-white transition-all cursor-pointer backdrop-blur-sm"
      >
        <ChevronRight size={14} />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
        {cards.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i, i > current ? 1 : -1)}
            className="cursor-pointer border-none p-0 transition-all duration-300 rounded-full"
            style={{
              width: i === current ? 20 : 6,
              height: 6,
              background: i === current ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.3)',
            }}
          />
        ))}
      </div>

      {/* Progress bar */}
      {!isPaused && (
        <motion.div
          key={`bar-${current}`}
          className="absolute top-0 left-0 h-0.5 bg-white/50 z-20 rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 3.5, ease: 'linear' }}
        />
      )}
    </div>
  )
}