import { useState } from 'react'
import {
    ArrowLeftRight,
    ChevronDown,
    ShieldCheck,
    Zap,
    Info,
} from 'lucide-react'

type TradeMode = 'Buy' | 'Sell' | 'Swap'

const cryptoOptions = [
    {
        symbol: 'BTC',
        name: 'Bitcoin',
        logo: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png',
        price: 167453200,
        change: 2.4,
    },
    {
        symbol: 'USDT',
        name: 'Tether',
        logo: 'https://assets.coingecko.com/coins/images/325/small/Tether.png',
        price: 1588,
        change: 0.1,
    },
]

const currencyOptions = [
    { code: 'NGN', name: 'Nigerian Naira', symbol: '₦', flag: 'https://flagcdn.com/w20/ng.png' },
    { code: 'GHS', name: 'Ghana Cedi', symbol: 'GH₵', flag: 'https://flagcdn.com/w20/gh.png' },
    { code: 'BWP', name: 'Botswana Pula', symbol: 'P', flag: 'https://flagcdn.com/w20/bw.png' },
    { code: 'XOF', name: 'CFA Franc', symbol: 'CFA', flag: 'https://flagcdn.com/w20/tg.png' },
]

export default function TradePage() {
    const [mode, setMode] = useState<TradeMode>('Swap')
    const [amount, setAmount] = useState('')
    
    // Swap specific states
    const [fromCrypto, setFromCrypto] = useState(cryptoOptions[0]) // BTC
    const [toCrypto, setToCrypto] = useState(cryptoOptions[1])     // USDT
    const [selectedCurrency, setSelectedCurrency] = useState(currencyOptions[0]) // Payment currency
    
    const [showFromCryptoDropdown, setShowFromCryptoDropdown] = useState(false)
    const [showToCryptoDropdown, setShowToCryptoDropdown] = useState(false)
    const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false)

    // Available crypto for "To" dropdown (exclude the one selected in "From")
    const availableToCrypto = cryptoOptions.filter(c => c.symbol !== fromCrypto.symbol)
    
    // Available crypto for "From" dropdown (exclude the one selected in "To")
    const availableFromCrypto = cryptoOptions.filter(c => c.symbol !== toCrypto.symbol)

    // Swap rate: BTC -> USDT or USDT -> BTC
    const swapRate = () => {
        if (fromCrypto.symbol === 'BTC' && toCrypto.symbol === 'USDT') {
            return 65432.50 // 1 BTC = 65,432.50 USDT
        } else if (fromCrypto.symbol === 'USDT' && toCrypto.symbol === 'BTC') {
            return 0.0000153 // 1 USDT = 0.0000153 BTC
        }
        return 1
    }

    const swapReceiveAmount = amount
        ? (parseFloat(amount) * swapRate()).toLocaleString(undefined, {
            minimumFractionDigits: toCrypto.symbol === 'BTC' ? 8 : 2,
            maximumFractionDigits: toCrypto.symbol === 'BTC' ? 8 : 2
        })
        : '0'

    const handleSwapAssets = () => {
        const tempCrypto = fromCrypto
        setFromCrypto(toCrypto)
        setToCrypto(tempCrypto)
        setAmount('')
    }

    // For Buy/Sell mode
    const [selectedCrypto, setSelectedCrypto] = useState(cryptoOptions[0])
    const rate = selectedCrypto.price
    const receiveAmount = amount
        ? (parseFloat(amount) / rate).toFixed(8)
        : ''

    return (
        <div className="p-6 max-w-7xl mx-auto">

            {/* Page header */}
            <div className="mb-8">
                <h1 className="font-display text-2xl font-black text-ink">Trade</h1>
                <p className="text-sm text-ink-muted mt-1">
                    Buy, sell, and swap crypto at the best market rates
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* LEFT — Trade form */}
                <div className="lg:col-span-2 flex flex-col gap-6">

                    {/* Trade card */}
                    <div className="bg-card border border-line rounded-2xl overflow-hidden">

                        {/* Mode tabs */}
                        <div className="flex border-b border-line">
                            {(['Buy', 'Sell', 'Swap'] as TradeMode[]).map((m) => (
                                <button
                                    key={m}
                                    onClick={() => setMode(m)}
                                    className={`
                                        flex-1 py-4 text-sm font-bold border-none cursor-pointer transition-colors
                                        ${mode === m
                                            ? 'text-brand bg-brand-light border-b-2 border-brand'
                                            : 'text-ink-muted bg-card hover:text-ink hover:bg-card-alt'
                                        }
                                    `}
                                >
                                    {m}
                                </button>
                            ))}
                        </div>

                        <div className="p-6 flex flex-col gap-5">

                            {/* SWAP MODE - Crypto to Crypto */}
                            {mode === 'Swap' ? (
                                <>
                                    {/* From Section */}
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">
                                            You Send
                                        </label>
                                        
                                        <div className="flex items-center gap-3 bg-card-alt border border-line rounded-xl px-4 py-3.5 focus-within:border-brand transition-colors">
                                            <input
                                                type="number"
                                                placeholder="0.00"
                                                value={amount}
                                                onChange={(e) => setAmount(e.target.value)}
                                                className="flex-1 bg-transparent text-xl font-black text-ink outline-none placeholder:text-ink-faint font-display"
                                            />
                                            
                                            {/* From Crypto Selector */}
                                            <div className="relative">
                                                <button
                                                    onClick={() => setShowFromCryptoDropdown(!showFromCryptoDropdown)}
                                                    className="flex items-center gap-2 bg-card border border-line rounded-lg px-3 py-2 hover:border-line-dark transition-colors cursor-pointer shrink-0"
                                                >
                                                    <img
                                                        src={fromCrypto.logo}
                                                        alt={fromCrypto.symbol}
                                                        className="w-5 h-5 rounded-full"
                                                    />
                                                    <span className="text-sm font-bold text-ink">{fromCrypto.symbol}</span>
                                                    <ChevronDown size={13} className="text-ink-faint" />
                                                </button>
                                                {showFromCryptoDropdown && (
                                                    <div className="absolute right-0 mt-2 w-48 bg-card border border-line rounded-xl shadow-lg z-10">
                                                        {availableFromCrypto.map((crypto) => (
                                                            <button
                                                                key={crypto.symbol}
                                                                onClick={() => {
                                                                    setFromCrypto(crypto)
                                                                    setShowFromCryptoDropdown(false)
                                                                }}
                                                                className="w-full flex items-center gap-3 px-4 py-2 hover:bg-brand-light transition-colors text-left"
                                                            >
                                                                <img src={crypto.logo} alt={crypto.symbol} className="w-5 h-5 rounded-full" />
                                                                <div>
                                                                    <p className="text-sm font-semibold text-ink">{crypto.symbol}</p>
                                                                    <p className="text-xs text-ink-muted">{crypto.name}</p>
                                                                </div>
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Swap Arrow */}
                                    <div className="flex items-center gap-4">
                                        <div className="flex-1 h-px bg-line" />
                                        <button 
                                            onClick={handleSwapAssets}
                                            className="w-9 h-9 rounded-full border border-line bg-card flex items-center justify-center hover:border-brand hover:text-brand transition-colors cursor-pointer text-ink-muted"
                                        >
                                            <ArrowLeftRight size={15} />
                                        </button>
                                        <div className="flex-1 h-px bg-line" />
                                    </div>

                                    {/* To Section */}
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">
                                            You Receive
                                        </label>
                                        
                                        <div className="flex items-center gap-3 bg-up-light border border-line rounded-xl px-4 py-3.5">
                                            <p className="flex-1 text-xl font-black text-ink font-display">
                                                {swapReceiveAmount} {toCrypto.symbol}
                                            </p>
                                            
                                            {/* To Crypto Selector - Cannot select the same as From */}
                                            <div className="relative">
                                                <button
                                                    onClick={() => setShowToCryptoDropdown(!showToCryptoDropdown)}
                                                    className="flex items-center gap-2 bg-card border border-line rounded-lg px-3 py-2 hover:border-line-dark transition-colors cursor-pointer shrink-0"
                                                >
                                                    <img
                                                        src={toCrypto.logo}
                                                        alt={toCrypto.symbol}
                                                        className="w-5 h-5 rounded-full"
                                                    />
                                                    <span className="text-sm font-bold text-ink">{toCrypto.symbol}</span>
                                                    <ChevronDown size={13} className="text-ink-faint" />
                                                </button>
                                                {showToCryptoDropdown && (
                                                    <div className="absolute right-0 mt-2 w-48 bg-card border border-line rounded-xl shadow-lg z-10">
                                                        {availableToCrypto.map((crypto) => (
                                                            <button
                                                                key={crypto.symbol}
                                                                onClick={() => {
                                                                    setToCrypto(crypto)
                                                                    setShowToCryptoDropdown(false)
                                                                }}
                                                                className="w-full flex items-center gap-3 px-4 py-2 hover:bg-brand-light transition-colors text-left"
                                                            >
                                                                <img src={crypto.logo} alt={crypto.symbol} className="w-5 h-5 rounded-full" />
                                                                <div>
                                                                    <p className="text-sm font-semibold text-ink">{crypto.symbol}</p>
                                                                    <p className="text-xs text-ink-muted">{crypto.name}</p>
                                                                </div>
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Rate Info */}
                                    <div className="bg-card-alt rounded-xl px-4 py-3 flex flex-col gap-2">
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="text-ink-muted flex items-center gap-1">
                                                <Info size={12} />
                                                Exchange Rate
                                            </span>
                                            <span className="font-bold text-ink">
                                                1 {fromCrypto.symbol} = {swapRate().toLocaleString()} {toCrypto.symbol}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="text-ink-muted">Transaction Fee</span>
                                            <span className="font-bold text-up">Free</span>
                                        </div>
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="text-ink-muted">Settlement Time</span>
                                            <span className="font-bold text-ink flex items-center gap-1">
                                                <Zap size={11} className="text-brand" />
                                                Instant
                                            </span>
                                        </div>
                                    </div>

                                    <button className="w-full bg-brand hover:bg-brand-hover text-white font-bold text-sm py-4 rounded-xl transition-colors cursor-pointer border-none">
                                        Swap {fromCrypto.symbol} to {toCrypto.symbol}
                                    </button>
                                </>
                            ) : (
                                // BUY/SELL MODE - Crypto to Fiat or Fiat to Crypto
                                <>
                                    {/* You pay / You send */}
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">
                                            {mode === 'Buy' ? 'You Pay' : 'You Send'}
                                        </label>
                                        <div className="flex items-center gap-3 bg-card-alt border border-line rounded-xl px-4 py-3.5 focus-within:border-brand transition-colors">
                                            <input
                                                type="number"
                                                placeholder="0.00"
                                                value={amount}
                                                onChange={(e) => setAmount(e.target.value)}
                                                className="flex-1 bg-transparent text-xl font-black text-ink outline-none placeholder:text-ink-faint font-display"
                                            />
                                            
                                            {/* Currency Selector (for payment) */}
                                            <div className="relative">
                                                <button
                                                    onClick={() => setShowCurrencyDropdown(!showCurrencyDropdown)}
                                                    className="flex items-center gap-2 bg-card border border-line rounded-lg px-3 py-2 hover:border-line-dark transition-colors cursor-pointer shrink-0"
                                                >
                                                    <img
                                                        src={selectedCurrency.flag}
                                                        alt={selectedCurrency.code}
                                                        className="w-5 h-3.5 rounded-sm object-cover"
                                                    />
                                                    <span className="text-sm font-bold text-ink">{selectedCurrency.code}</span>
                                                    <ChevronDown size={13} className="text-ink-faint" />
                                                </button>
                                                {showCurrencyDropdown && (
                                                    <div className="absolute right-0 mt-2 w-56 bg-card border border-line rounded-xl shadow-lg z-10">
                                                        {currencyOptions.map((currency) => (
                                                            <button
                                                                key={currency.code}
                                                                onClick={() => {
                                                                    setSelectedCurrency(currency)
                                                                    setShowCurrencyDropdown(false)
                                                                }}
                                                                className="w-full flex items-center gap-3 px-4 py-2 hover:bg-brand-light transition-colors text-left"
                                                            >
                                                                <img src={currency.flag} alt={currency.code} className="w-5 h-4 rounded-sm object-cover" />
                                                                <div>
                                                                    <p className="text-sm font-semibold text-ink">{currency.name}</p>
                                                                    <p className="text-xs text-ink-muted">{currency.code}</p>
                                                                </div>
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Quick amounts for Buy/Sell */}
                                        {mode === 'Buy' && (
                                            <div className="flex items-center gap-2 mt-1">
                                                {['10,000', '50,000', '100,000', '500,000'].map((amt) => (
                                                    <button
                                                        key={amt}
                                                        onClick={() => setAmount(amt.replace(',', ''))}
                                                        className="text-xs font-semibold text-brand bg-brand-light px-3 py-1 rounded-lg hover:bg-brand hover:text-white transition-colors cursor-pointer"
                                                    >
                                                        {selectedCurrency.symbol}{amt}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Arrow */}
                                    <div className="flex items-center gap-4">
                                        <div className="flex-1 h-px bg-line" />
                                        <div className="w-9 h-9 rounded-full border border-line bg-card flex items-center justify-center text-ink-muted">
                                            <ArrowLeftRight size={15} />
                                        </div>
                                        <div className="flex-1 h-px bg-line" />
                                    </div>

                                    {/* You receive / You get */}
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">
                                            {mode === 'Buy' ? 'You Receive' : 'You Get'}
                                        </label>
                                        <div className="flex items-center gap-3 bg-up-light border border-line rounded-xl px-4 py-3.5">
                                            <p className="flex-1 text-xl font-black text-ink font-display">
                                                {receiveAmount || '0.00000000'}
                                            </p>
                                            {/* Crypto Selector */}
                                            <div className="relative">
                                                <button
                                                    onClick={() => setShowFromCryptoDropdown(!showFromCryptoDropdown)}
                                                    className="flex items-center gap-2 bg-card border border-line rounded-lg px-3 py-2 hover:border-line-dark transition-colors cursor-pointer shrink-0"
                                                >
                                                    <img
                                                        src={selectedCrypto.logo}
                                                        alt={selectedCrypto.symbol}
                                                        className="w-5 h-5 rounded-full"
                                                    />
                                                    <span className="text-sm font-bold text-ink">{selectedCrypto.symbol}</span>
                                                    <ChevronDown size={13} className="text-ink-faint" />
                                                </button>
                                                {showFromCryptoDropdown && (
                                                    <div className="absolute right-0 mt-2 w-48 bg-card border border-line rounded-xl shadow-lg z-10">
                                                        {cryptoOptions.map((crypto) => (
                                                            <button
                                                                key={crypto.symbol}
                                                                onClick={() => {
                                                                    setSelectedCrypto(crypto)
                                                                    setShowFromCryptoDropdown(false)
                                                                }}
                                                                className="w-full flex items-center gap-3 px-4 py-2 hover:bg-brand-light transition-colors text-left"
                                                            >
                                                                <img src={crypto.logo} alt={crypto.symbol} className="w-5 h-5 rounded-full" />
                                                                <div>
                                                                    <p className="text-sm font-semibold text-ink">{crypto.symbol}</p>
                                                                    <p className="text-xs text-ink-muted">{crypto.name}</p>
                                                                </div>
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Rate Info */}
                                    <div className="bg-card-alt rounded-xl px-4 py-3 flex flex-col gap-2">
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="text-ink-muted flex items-center gap-1">
                                                <Info size={12} />
                                                Exchange Rate
                                            </span>
                                            <span className="font-bold text-ink">
                                                1 {selectedCrypto.symbol} = {selectedCurrency.symbol}{rate.toLocaleString()}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="text-ink-muted">Transaction Fee</span>
                                            <span className="font-bold text-up">Free</span>
                                        </div>
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="text-ink-muted">Settlement Time</span>
                                            <span className="font-bold text-ink flex items-center gap-1">
                                                <Zap size={11} className="text-brand" />
                                                Instant
                                            </span>
                                        </div>
                                    </div>

                                    <button className="w-full bg-brand hover:bg-brand-hover text-white font-bold text-sm py-4 rounded-xl transition-colors cursor-pointer border-none">
                                        {mode === 'Buy' ? `Buy ${selectedCrypto.symbol}` : `Sell ${selectedCrypto.symbol}`}
                                    </button>
                                </>
                            )}

                            {/* Trust note */}
                            <div className="flex items-center justify-center gap-2">
                                <ShieldCheck size={13} className="text-up" />
                                <span className="text-xs text-ink-faint">
                                    Secured by BitGo. KYC verified transactions only.
                                </span>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}