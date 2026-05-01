import { Wallet } from 'lucide-react'
import { CRYPTO_OPTIONS, MOCK_WALLET } from '@/data/mock'
import type { CurrencyOption } from '@/types'

interface WalletSummaryProps {
  selectedCurrency: CurrencyOption
  fiatBalance: number
}

export default function WalletSummary({ selectedCurrency, fiatBalance }: WalletSummaryProps) {
  return (
    <div className="bg-card border border-line rounded-2xl p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-ink">Your Wallet</p>
        <Wallet size={15} className="text-ink-muted" />
      </div>

      {/* Fiat balance */}
      <div className="bg-brand-light border border-brand rounded-xl px-4 py-3">
        <p className="text-xs text-ink-muted mb-1">Available Balance</p>
        <p className="font-display text-xl font-black text-ink">
          {selectedCurrency.symbol}{fiatBalance.toLocaleString()}
        </p>
        <p className="text-xs text-ink-muted mt-0.5">{selectedCurrency.code}</p>
      </div>

      {/* Crypto balances */}
      <div className="flex flex-col gap-3">
        {CRYPTO_OPTIONS.map((crypto) => {
          const balance = MOCK_WALLET[crypto.symbol as keyof typeof MOCK_WALLET]
          const price = crypto[selectedCurrency.priceKey as keyof typeof crypto] as number
          const valueInFiat = balance * price

          return (
            <div
              key={crypto.symbol}
              className="flex items-center justify-between py-2.5 border-b border-line last:border-0"
            >
              <div className="flex items-center gap-3">
                <img
                  src={crypto.logo}
                  alt={crypto.symbol}
                  className="w-8 h-8 rounded-full"
                />
                <div>
                  <p className="text-sm font-bold text-ink">{balance} {crypto.symbol}</p>
                  <p className="text-xs text-ink-faint">{crypto.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold text-ink-muted">
                  {selectedCurrency.symbol}{valueInFiat.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}