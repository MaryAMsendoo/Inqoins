import { useState } from 'react'
import { TrendingUp, TrendingDown, RefreshCw, ArrowUpRight, ArrowRight, Info } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { CRYPTO_OPTIONS, CURRENCY_OPTIONS, SWAP_RATES } from '@/data/mock'

type RateFilter = 'all' | 'buy' | 'sell' | 'swap'

export default function RatesPage() {
    const [refreshing, setRefreshing] = useState(false)
    const [time, setTime] = useState(new Date().toLocaleTimeString())
    const [filter, setFilter] = useState<RateFilter>('all')

    const handleRefresh = async () => {
        setRefreshing(true)
        await new Promise((r) => setTimeout(r, 1200))
        setTime(new Date().toLocaleTimeString())
        setRefreshing(false)
    }
    const getRate = (crypto: typeof CRYPTO_OPTIONS[number], key: string): number => {
        return (crypto as any)[key] ?? 0
    }
    // Build table rows based on filter
    const buildRows = () => {
        if (filter === 'swap') {
            return [
                {
                    from: { code: 'BTC', name: 'Bitcoin', logo: CRYPTO_OPTIONS[0].logo, isCrypto: true },
                    to: { code: 'USDT', name: 'Tether', logo: CRYPTO_OPTIONS[1].logo, isCrypto: true },
                    rate: SWAP_RATES['BTC-USDT'],
                    rateLabel: 'USDT per 1 BTC',
                    symbol: '',
                    change: CRYPTO_OPTIONS[0].change,
                },
                {
                    from: { code: 'USDT', name: 'Tether', logo: CRYPTO_OPTIONS[1].logo, isCrypto: true },
                    to: { code: 'BTC', name: 'Bitcoin', logo: CRYPTO_OPTIONS[0].logo, isCrypto: true },
                    rate: SWAP_RATES['USDT-BTC'],
                    rateLabel: 'BTC per 1 USDT',
                    symbol: '',
                    change: CRYPTO_OPTIONS[1].change,
                },
            ]
        }

        return CURRENCY_OPTIONS.flatMap((currency) =>
            CRYPTO_OPTIONS.map((crypto) => {
                let rate = 0
                let rateLabel = ''

                if (filter === 'buy') {
                    rate = getRate(crypto, currency.buyKey)
                    rateLabel = `${currency.symbol} per 1 ${crypto.symbol}`
                } else if (filter === 'sell') {
                    rate = getRate(crypto, currency.sellKey)
                    rateLabel = `${currency.symbol} per 1 ${crypto.symbol}`
                } else {
                    rate = getRate(crypto, currency.priceKey)
                    rateLabel = `${currency.symbol} per 1 ${crypto.symbol}`
                }

                const isSell = filter === 'sell'

                return {
                    from: isSell
                        ? { code: crypto.symbol, name: crypto.name, logo: crypto.logo, isCrypto: true }
                        : { code: currency.code, name: currency.name, flag: currency.flag, isCrypto: false },
                    to: isSell
                        ? { code: currency.code, name: currency.name, flag: currency.flag, isCrypto: false }
                        : { code: crypto.symbol, name: crypto.name, logo: crypto.logo, isCrypto: true },
                    rate,
                    rateLabel,
                    symbol: currency.symbol,
                    change: crypto.change,
                }
            })
        )
    }

    const rows = buildRows()

    const filterConfig = [
        {
            key: 'all' as RateFilter,
            label: 'All Rates',
            description: 'Mid-market reference rates',
        },
        {
            key: 'buy' as RateFilter,
            label: 'Buy Rates',
            description: 'Rate when you buy crypto',
        },
        {
            key: 'sell' as RateFilter,
            label: 'Sell Rates',
            description: 'Rate when you sell crypto',
        },
        {
            key: 'swap' as RateFilter,
            label: 'Swap Rates',
            description: 'BTC ↔ USDT internal rate',
        },
    ]

    return (
        <div className="p-4 sm:p-6 max-w-6xl mx-auto">

            {/* Header - Responsive */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6 sm:mb-8">
                <div>
                   
                    <h1 className="font-display text-xl sm:text-2xl font-black text-ink">Exchange Rates</h1>
                </div>

                <button
                    onClick={handleRefresh}
                    disabled={refreshing}
                    className="flex items-center justify-center gap-2 bg-card border border-line hover:border-brand text-ink-muted hover:text-brand text-xs font-semibold px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer disabled:opacity-50 w-full sm:w-auto"
                >
                    <RefreshCw size={13} className={refreshing ? 'animate-spin text-brand' : ''} />
                    {refreshing ? 'Refreshing...' : `Updated ${time}`}
                </button>
            </div>

            {/* Filter tabs - Responsive wrap */}
            <div className="flex flex-col gap-3 mb-6">
                <div className="flex flex-wrap items-center gap-2">
                    {filterConfig.map((f) => (
                        <button
                            key={f.key}
                            onClick={() => setFilter(f.key)}
                            className={`flex items-center gap-2 text-xs font-bold px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border transition-all cursor-pointer
                                ${filter === f.key
                                    ? 'bg-brand text-white border-brand'
                                    : 'bg-card text-ink-muted border-line hover:border-brand hover:text-brand'
                                }`}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Active filter description - Responsive */}
                <div className="flex items-start gap-2 px-1">
                    <Info size={13} className="text-ink-faint shrink-0 mt-0.5" />
                    <p className="text-xs text-ink-muted">
                        {filterConfig.find(f => f.key === filter)?.description}
                        {filter === 'buy' && ' — Inqoins sells crypto to you at this rate.'}
                        {filter === 'sell' && ' — Inqoins buys crypto from you at this rate.'}
                        {filter === 'swap' && ' — Internal rate for swapping between BTC and USDT.'}
                        {filter === 'all' && ' — Reference mid-market rates. Actual trade rates vary slightly.'}
                    </p>
                </div>
            </div>

            {/* Mobile Card View (visible on mobile only) */}
            <div className="block md:hidden space-y-4">
                {rows.map((row, i) => (
                    <div key={i} className="bg-card border border-line rounded-2xl p-4 space-y-3 hover:bg-card-alt transition-colors">
                        {/* From & To Row */}
                        <div className="flex items-center justify-between">
                            {/* From */}
                            <div className="flex items-center gap-3 flex-1">
                                {row.from.isCrypto ? (
                                    <img
                                        src={(row.from as any).logo}
                                        alt={row.from.code}
                                        className="w-10 h-10 rounded-full border border-line shrink-0"
                                    />
                                ) : (
                                    <img
                                        src={(row.from as any).flag}
                                        alt={row.from.code}
                                        className="w-12 h-8 rounded-md object-cover border border-line shadow-sm shrink-0"
                                    />
                                )}
                                <div>
                                    <p className="text-base font-bold text-ink">{row.from.code}</p>
                                    <p className="text-xs text-ink-faint">{row.from.name}</p>
                                </div>
                            </div>

                            {/* Arrow */}
                            <div className="flex justify-center px-2">
                                <div className="w-8 h-8 rounded-full bg-card-alt border border-line flex items-center justify-center">
                                    <ArrowRight size={14} className="text-ink-faint" />
                                </div>
                            </div>

                            {/* To */}
                            <div className="flex items-center gap-3 flex-1 justify-end">
                                <div className="text-right">
                                    <p className="text-base font-bold text-ink">{row.to.code}</p>
                                    <p className="text-xs text-ink-faint">{row.to.name}</p>
                                </div>
                                {row.to.isCrypto ? (
                                    <img
                                        src={(row.to as any).logo}
                                        alt={row.to.code}
                                        className="w-10 h-10 rounded-full border border-line shrink-0"
                                    />
                                ) : (
                                    <img
                                        src={(row.to as any).flag}
                                        alt={row.to.code}
                                        className="w-12 h-8 rounded-md object-cover border border-line shadow-sm shrink-0"
                                    />
                                )}
                            </div>
                        </div>

                        {/* Rate & Change Row */}
                        <div className="flex items-center justify-between pt-3 border-t border-line">
                            <div>
                                <p className="text-xs text-ink-faint mb-1">{row.rateLabel}</p>
                                <p className="text-lg font-bold text-ink tabular-nums">
                                    {filter === 'swap'
                                        ? row.rate.toLocaleString(undefined, { maximumFractionDigits: 8 })
                                        : `${row.symbol}${(row.rate ?? 0).toLocaleString()}
                                    `}
                                </p>
                            </div>
                            <div className="text-right">
                                <div className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full
                                    ${row.change >= 0 ? 'bg-up-light text-up' : 'bg-down-light text-down'}`}
                                >
                                    {row.change >= 0
                                        ? <TrendingUp size={11} />
                                        : <TrendingDown size={11} />
                                    }
                                    {row.change >= 0 ? '+' : ''}{row.change}%
                                </div>
                            </div>
                        </div>

                        {/* Trade Button */}
                        <div className="pt-2">
                            <NavLink
                                to="/dashboard/trade"
                                className="flex items-center justify-center gap-2 w-full bg-brand hover:bg-brand-hover text-white text-sm font-bold py-2.5 rounded-xl transition-colors"
                            >
                                Trade {row.from.code} to {row.to.code}
                                <ArrowUpRight size={14} />
                            </NavLink>
                        </div>
                    </div>
                ))}
            </div>

            {/* Desktop Table View (hidden on mobile) */}
            <div className="hidden md:block bg-card border border-line rounded-2xl overflow-hidden">
                {/* Table header */}
                <div className="grid grid-cols-12 gap-4 px-6 py-3.5 bg-card-alt border-b border-line">
                    <div className="col-span-3">
                        <p className="text-xs font-bold text-ink-faint uppercase tracking-wider">From</p>
                    </div>
                    <div className="col-span-1" />
                    <div className="col-span-3">
                        <p className="text-xs font-bold text-ink-faint uppercase tracking-wider">To</p>
                    </div>
                    <div className="col-span-2 text-right">
                        <p className="text-xs font-bold text-ink-faint uppercase tracking-wider">Rate</p>
                    </div>
                    <div className="col-span-2 text-right">
                        <p className="text-xs font-bold text-ink-faint uppercase tracking-wider">24h Change</p>
                    </div>
                    <div className="col-span-1" />
                </div>

                {/* Table Rows */}
                <div className="flex flex-col divide-y divide-line">
                    {rows.map((row, i) => (
                        <div
                            key={i}
                            className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-card-alt transition-colors group"
                        >
                            {/* From */}
                            <div className="col-span-3 flex items-center gap-3">
                                {row.from.isCrypto ? (
                                    <img
                                        src={(row.from as any).logo}
                                        alt={row.from.code}
                                        className="w-8 h-8 rounded-full border border-line shrink-0"
                                    />
                                ) : (
                                    <img
                                        src={(row.from as any).flag}
                                        alt={row.from.code}
                                        className="w-9 h-6 rounded-md object-cover border border-line shadow-sm shrink-0"
                                    />
                                )}
                                <div>
                                    <p className="text-sm font-bold text-ink">{row.from.code}</p>
                                    <p className="text-xs text-ink-faint">{row.from.name}</p>
                                </div>
                            </div>

                            {/* Arrow */}
                            <div className="col-span-1 flex justify-center">
                                <div className="w-7 h-7 rounded-full bg-card-alt border border-line flex items-center justify-center">
                                    <ArrowRight size={13} className="text-ink-faint" />
                                </div>
                            </div>

                            {/* To */}
                            <div className="col-span-3 flex items-center gap-3">
                                {row.to.isCrypto ? (
                                    <img
                                        src={(row.to as any).logo}
                                        alt={row.to.code}
                                        className="w-8 h-8 rounded-full border border-line shrink-0"
                                    />
                                ) : (
                                    <img
                                        src={(row.to as any).flag}
                                        alt={row.to.code}
                                        className="w-9 h-6 rounded-md object-cover border border-line shadow-sm shrink-0"
                                    />
                                )}
                                <div>
                                    <p className="text-sm font-bold text-ink">{row.to.code}</p>
                                    <p className="text-xs text-ink-faint">{row.to.name}</p>
                                </div>
                            </div>

                            {/* Rate */}
                            <div className="col-span-2 text-right">
                                <p className="text-sm font-bold text-ink tabular-nums">
                                    {filter === 'swap'
                                        ? row.rate.toLocaleString(undefined, { maximumFractionDigits: 8 })
                                        : `${row.symbol}${(row.rate ?? 0).toLocaleString()}`
                                    }
                                </p>
                                <p className="text-xs text-ink-faint mt-0.5">{row.rateLabel}</p>
                            </div>

                            {/* Change */}
                            <div className="col-span-2 flex items-center justify-end">
                                <div className={`flex items-center gap-1.5 text-xs font-bold px-2.5 py-1.5 rounded-full
                                    ${row.change >= 0 ? 'bg-up-light text-up' : 'bg-down-light text-down'}`}
                                >
                                    {row.change >= 0
                                        ? <TrendingUp size={11} />
                                        : <TrendingDown size={11} />
                                    }
                                    {row.change >= 0 ? '+' : ''}{row.change}%
                                </div>
                            </div>

                            {/* Trade action */}
                            <div className="col-span-1 flex justify-end">
                                <NavLink
                                    to="/dashboard/trade"
                                    className="no-underline opacity-0 group-hover:opacity-100 flex items-center gap-1 text-xs font-bold text-brand hover:text-brand-hover transition-all"
                                >
                                    Trade
                                    <ArrowUpRight size={12} />
                                </NavLink>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Table footer */}
                <div className="px-6 py-4 border-t border-line bg-card-alt flex items-center justify-between">
                    <p className="text-xs text-ink-faint">
                        {rows.length} pairs
                    </p>
                    <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-up animate-pulse" />
                        <span className="text-xs text-ink-muted font-medium">Live prices</span>
                    </div>
                </div>
            </div>

            {/* Bottom CTA - Responsive */}
            <div className="mt-6 bg-card border border-line rounded-2xl px-4 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                    <p className="text-sm font-bold text-ink">Ready to trade at these rates?</p>
                    <p className="text-xs text-ink-muted mt-0.5">
                        Zero hidden fees. Instant settlement. Secured by BitGo.
                    </p>
                </div>
                <NavLink
                    to="/dashboard/trade"
                    className="no-underline shrink-0 flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover text-white text-sm font-bold px-6 py-3 rounded-xl transition-colors w-full sm:w-auto"
                >
                    Start Trading
                    <ArrowUpRight size={14} />
                </NavLink>
            </div>
        </div>
    )
}