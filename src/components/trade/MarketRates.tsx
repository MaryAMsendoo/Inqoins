import { TrendingUp, TrendingDown } from 'lucide-react'
import { CRYPTO_OPTIONS } from '@/data/mock'
import type { CurrencyOption } from '@/types'

interface MarketRatesProps {
  selectedCurrency: CurrencyOption
}

export default function MarketRates({ selectedCurrency }: MarketRatesProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {CRYPTO_OPTIONS.map((crypto) => {
        const price = crypto[selectedCurrency.priceKey as keyof typeof crypto] as number
        return (
          <div
            key={crypto.symbol}
            className="bg-card border border-line rounded-2xl p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <img
                src={crypto.logo}
                alt={crypto.symbol}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="text-sm font-bold text-ink">{crypto.symbol}</p>
                <p className="text-xs text-ink-muted">{crypto.name}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-ink">
                {selectedCurrency.symbol}{price.toLocaleString()}
              </p>
              <div className={`flex items-center justify-end gap-1 text-xs font-semibold
                ${crypto.change >= 0 ? 'text-up' : 'text-down'}`}
              >
                {crypto.change >= 0
                  ? <TrendingUp size={11} />
                  : <TrendingDown size={11} />
                }
                {crypto.change >= 0 ? '+' : ''}{crypto.change}%
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}