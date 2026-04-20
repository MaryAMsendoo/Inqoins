import { TrendingUp, TrendingDown } from 'lucide-react'
import { cryptoPrices } from '@/data/mock'

const coinLogos: Record<string, string> = {
  BTC: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png',
  USDT: 'https://assets.coingecko.com/coins/images/325/small/Tether.png',
}

const flagImages: Record<string, string> = {
  NGN: 'https://flagcdn.com/w20/ng.png',
  GHS: 'https://flagcdn.com/w20/gh.png',
  USD: 'https://flagcdn.com/w20/us.png',
}

const currencySymbols: Record<string, string> = {
  NGN: '₦',
  GHS: 'GH₵',
  USD: '$',
}

export default function PriceTicker() {
  const doubled = [...cryptoPrices, ...cryptoPrices]

  return (
    <div className="bg-card border-y border-line overflow-hidden relative">

      {/* Left fade */}
      <div
        className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #ffffff 0%, transparent 100%)' }}
      />
      {/* Right fade */}
      <div
        className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, #ffffff 0%, transparent 100%)' }}
      />

      <div
        className="flex items-center"
        style={{
          animation: 'ticker 40s linear infinite',
          width: 'max-content',
        }}
      >
        {doubled.map((item, i) => (
          <div
            key={`${item.id}-${i}`}
            className="flex items-center gap-4 px-6 py-4 border-r border-line shrink-0 hover:bg-card-alt transition-colors cursor-default"
          >
            {/* Coin logo */}
            <img
              src={coinLogos[item.symbol]}
              alt={item.symbol}
              className="w-7 h-7 rounded-full"
            />

            {/* Pair name */}
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-ink">
                  {item.symbol}
                </span>
                <span className="text-xs text-ink-faint">/</span>
                <div className="flex items-center gap-1">
                  <img
                    src={flagImages[item.currency]}
                    alt={item.currency}
                    className="w-4 h-3 rounded-sm object-cover"
                  />
                  <span className="text-xs font-semibold text-ink-muted">
                    {item.currency}
                  </span>
                </div>
              </div>
              <span className="text-xs text-ink-faint">{item.name}</span>
            </div>

            {/* Price */}
            <div className="flex flex-col items-end">
              <span className="text-sm font-bold text-ink tabular-nums">
                {currencySymbols[item.currency]}
                {item.price.toLocaleString()}
              </span>
              <div className={`flex items-center gap-1 text-xs font-semibold
                ${item.change24h >= 0 ? 'text-up' : 'text-down'}`}
              >
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}