import { TrendingUp, TrendingDown } from 'lucide-react'
import { CRYPTO_OPTIONS } from '@/data/mock'
import type { CurrencyOption } from '@/types'

interface Props {
  selectedCurrency: CurrencyOption
}

export default function MarketRates({ selectedCurrency }: Props) {
  return (
    <div className="flex items-center gap-3 overflow-x-auto pb-0.5 scrollbar-hide">
      {CRYPTO_OPTIONS.map((crypto) => {
        const price = crypto[selectedCurrency.priceKey as keyof typeof crypto] as number
        const up = crypto.change >= 0
        return (
          <div
            key={crypto.symbol}
            className="flex items-center gap-2.5 bg-card border border-line rounded-xl px-4 py-2.5 shrink-0 hover:border-brand transition-colors"
          >
            <img src={crypto.logo} alt={crypto.symbol} className="w-7 h-7 rounded-full" />
            <div>
              <p className="text-xs text-ink-muted">{crypto.symbol}</p>
              <p className="text-sm font-black text-ink font-display">
                {selectedCurrency.symbol}{price.toLocaleString()}
              </p>
            </div>
            <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg
              ${up ? 'text-up bg-up-light' : 'text-down bg-down-light'}`}
            >
              {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
              {up ? '+' : ''}{crypto.change}%
            </div>
          </div>
        )
      })}
    </div>
  )
}