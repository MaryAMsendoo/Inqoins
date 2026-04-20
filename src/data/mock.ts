import { 
  CryptoPrice, 
  Country, 
  Feature, 
  Stat, 
  NavLink 
} from '@/types'

// NAVIGATION LINKS
export const navLinks: NavLink[] = [
  { label: 'Trade', href: '#trade' },
  { label: 'Markets', href: '#markets' },
  { label: 'Security', href: '#security' },
  { label: 'About', href: '#about' },
]

// CRYPTO PRICES
export const cryptoPrices: CryptoPrice[] = [
  { 
    id: '1', 
    name: 'Bitcoin', 
    symbol: 'BTC', 
    price: 167453200, 
    change24h: 2.4, 
    currency: 'NGN', 
    flag: '🇳🇬' 
  },
  { 
    id: '2', 
    name: 'Tether USD', 
    symbol: 'USDT', 
    price: 1588.40, 
    change24h: 0.1, 
    currency: 'NGN', 
    flag: '🇳🇬' 
  },
  { 
    id: '3', 
    name: 'Bitcoin', 
    symbol: 'BTC', 
    price: 1764300, 
    change24h: -0.8, 
    currency: 'GHS', 
    flag: '🇬🇭' 
  },
  { 
    id: '4', 
    name: 'Tether USD', 
    symbol: 'USDT', 
    price: 16.73, 
    change24h: 0.2, 
    currency: 'GHS', 
    flag: '🇬🇭' 
  },
  { 
    id: '5', 
    name: 'Bitcoin', 
    symbol: 'BTC', 
    price: 105320, 
    change24h: 1.7, 
    currency: 'USD', 
    flag: '🌍' 
  },
  { 
    id: '6', 
    name: 'Tether USD', 
    symbol: 'USDT', 
    price: 1.00, 
    change24h: 0.0, 
    currency: 'USD', 
    flag: '🌍' 
  },
]

// COUNTRIES (African Markets)
export const countries: Country[] = [
  { name: 'Nigeria', flag: '🇳🇬', currency: 'NGN · Naira', code: 'NG' },
  { name: 'Ghana', flag: '🇬🇭', currency: 'GHS · Cedi', code: 'GH' },
  { name: 'Botswana', flag: '🇧🇼', currency: 'BWP · Pula', code: 'BW' },
  { name: 'Togo', flag: '🇹🇬', currency: 'XOF · CFA', code: 'TG' },
  { name: 'Benin', flag: '🇧🇯', currency: 'XOF · CFA', code: 'BJ' },
  { name: 'Sierra Leone', flag: '🇸🇱', currency: 'SLL · Leone', code: 'SL' },
]

// FEATURES
export const features: Feature[] = [
  {
    id: '1',
    icon: 'shield',
    title: 'BitGo Security',
    description: 'Institutional-grade custody with multi-signature wallets. Your funds are always insured and protected.',
  },
  {
    id: '2',
    icon: 'zap',
    title: 'Instant Transactions',
    description: 'Buy and sell Bitcoin & USDT within seconds. No delays, no hidden fees, no surprises.',
  },
  {
    id: '3',
    icon: 'arrow-left-right',
    title: 'BTC / USDT Swap',
    description: 'Exchange between Bitcoin and USDT at the best available market rates, anytime.',
  },
  {
    id: '4',
    icon: 'smartphone',
    title: 'Web, iOS & Android',
    description: 'Access your account on any device. Fully responsive web app plus native mobile apps.',
  },
]

// STATISTICS
export const stats: Stat[] = [
  { value: '50K+', label: 'Active Users' },
  { value: '6', label: 'Countries' },
  { value: '$2M+', label: 'Traded Daily' },
  { value: '99.9%', label: 'Uptime' },
]

// ADDITIONAL CONSTANTS (Not in types)
export const BTC_NGN_RATE = 167453200
export const BTC_USD_RATE = 105320
export const USDT_NGN_RATE = 1588.40

// Payment methods configuration
export const paymentMethods = [
  { id: 'bank', name: 'Bank Transfer', icon: 'Banknote', countries: ['NG', 'GH', 'BW', 'TG', 'BJ', 'SL'] },
  { id: 'momo', name: 'Mobile Money', icon: 'Smartphone', countries: ['NG', 'GH', 'TG', 'BJ'] },
  { id: 'card', name: 'Card Payment', icon: 'CreditCard', countries: ['NG', 'GH', 'BW'] },
]

// Exchange rate configuration
export const exchangeRates = {
  NGN: { BTC: 167453200, USDT: 1588.40 },
  GHS: { BTC: 1764300, USDT: 16.73 },
  USD: { BTC: 105320, USDT: 1.00 },
}