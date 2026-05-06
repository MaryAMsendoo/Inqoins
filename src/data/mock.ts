import { 
  CryptoPrice, 
  Country, 
  Feature, 
  Stat, 
  NavLink,
  CryptoWalletBalance,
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

// DASHBOARD MOCK DATA
export const userProfile = {
  name: 'Mary Msen',
  email: 'mary.msen@example.com',
  avatar: 'MM',
  country: 'Nigeria',
  kycStatus: 'verified',
  accountType: 'Business',
  memberSince: '2023-01-15',
  lastLogin: '2026-04-29T10:30:00Z'
}

export const walletBalances = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    available: 0.024,
    locked: 0.001,
    value: 4018777,
    change24h: 2.4,
    icon: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png'
  },
  {
    symbol: 'USDT',
    name: 'Tether',
    available: 1200,
    locked: 50,
    value: 1902000,
    change24h: 0.1,
    icon: 'https://assets.coingecko.com/coins/images/325/small/Tether.png'
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    available: 0.5,
    locked: 0.1,
    value: 114988,
    change24h: 1.2,
    icon: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png'
  },
  {
    symbol: 'NGN',
    name: 'Naira',
    available: 6712340,
    locked: 0,
    value: 6712340,
    change24h: 0.5,
    icon: '₦'
  }
]

export const recentTransactions = [
  {
    id: 'tx_001',
    type: 'buy',
    asset: 'BTC',
    amount: 0.003,
    value: 502360,
    currency: 'NGN',
    status: 'completed',
    date: '2026-04-29T11:02:00Z',
    fee: 0,
    paymentMethod: 'Bank Transfer'
  },
  {
    id: 'tx_002',
    type: 'sell',
    asset: 'USDT',
    amount: 650,
    value: 1030660,
    currency: 'NGN',
    status: 'completed',
    date: '2026-04-28T17:34:00Z',
    fee: 0,
    paymentMethod: 'Mobile Money'
  },
  {
    id: 'tx_003',
    type: 'swap',
    asset: 'ETH → USDT',
    amount: 0.15,
    value: 347,
    currency: 'USD',
    status: 'pending',
    date: '2026-04-28T14:17:00Z',
    fee: 0,
    paymentMethod: 'Wallet'
  },
  {
    id: 'tx_004',
    type: 'buy',
    asset: 'BTC',
    amount: 0.001,
    value: 167453,
    currency: 'NGN',
    status: 'completed',
    date: '2026-04-27T10:41:00Z',
    fee: 0,
    paymentMethod: 'Card'
  },
  {
    id: 'tx_005',
    type: 'deposit',
    asset: 'NGN',
    amount: 500000,
    value: 500000,
    currency: 'NGN',
    status: 'completed',
    date: '2026-04-26T09:15:00Z',
    fee: 0,
    paymentMethod: 'Bank Transfer'
  }
]

export const marketData = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 167453200,
    change24h: 2.4,
    volume24h: 1250000000,
    marketCap: 3250000000000,
    icon: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png'
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    price: 229977,
    change24h: 1.2,
    volume24h: 850000000,
    marketCap: 27500000000,
    icon: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png'
  },
  {
    symbol: 'USDT',
    name: 'Tether',
    price: 1588,
    change24h: 0.1,
    volume24h: 50000000000,
    marketCap: 120000000000,
    icon: 'https://assets.coingecko.com/coins/images/325/small/Tether.png'
  },
  {
    symbol: 'BNB',
    name: 'Binance Coin',
    price: 621,
    change24h: 0.2,
    volume24h: 150000000,
    marketCap: 90000000000,
    icon: 'https://assets.coingecko.com/coins/images/825/small/bnb-icon2_2x.png'
  }
]

export const paymentMethods = [
  {
    id: 'bank',
    name: 'Bank Transfer',
    description: 'Direct bank transfer with instant settlement',
    icon: 'Building2',
    supported: true,
    fee: 0,
    limits: { min: 1000, max: 5000000 }
  },
  {
    id: 'momo',
    name: 'Mobile Money',
    description: 'MTN Mobile Money, Airtel Money, and more',
    icon: 'Smartphone',
    supported: true,
    fee: 0,
    limits: { min: 100, max: 1000000 }
  },
  {
    id: 'card',
    name: 'Debit/Credit Card',
    description: 'Visa, Mastercard, and Verve cards',
    icon: 'CreditCard',
    supported: true,
    fee: 1.5,
    limits: { min: 1000, max: 200000 }
  }
]

export const tradeLimits = {
  daily: 10000000,
  monthly: 50000000,
  usedToday: 2500000,
  usedMonth: 15000000
}

export const notifications = [
  {
    id: 'notif_001',
    type: 'trade',
    title: 'Trade Completed',
    message: 'Your BTC purchase of ₦502,360 has been completed',
    read: false,
    date: '2026-04-29T11:02:00Z'
  },
  {
    id: 'notif_002',
    type: 'security',
    title: 'New Login Detected',
    message: 'New login from Lagos, Nigeria',
    read: false,
    date: '2026-04-29T10:30:00Z'
  },
  {
    id: 'notif_003',
    type: 'system',
    title: 'Maintenance Notice',
    message: 'Scheduled maintenance on April 30th, 2-4 AM WAT',
    read: true,
    date: '2026-04-28T14:00:00Z'
  }
]

// ADDITIONAL CONSTANTS (Not in types)
export const BTC_NGN_RATE = 167453200
export const BTC_USD_RATE = 105320
export const USDT_NGN_RATE = 1588.40

// Exchange rate configuration
export const exchangeRates = {
  NGN: { BTC: 167453200, USDT: 1588.40 },
  GHS: { BTC: 1764300, USDT: 16.73 },
  USD: { BTC: 105320, USDT: 1.00 },
}

export const CRYPTO_OPTIONS = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    logo: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png',
    price_ngn: 167453200,
    price_ghs: 1764300,
    price_bwp: 1432100,
    price_xof: 98450000,
    price_sll: 2340000000,
    change: 2.4,
  },
  {
    symbol: 'USDT',
    name: 'Tether',
    logo: 'https://assets.coingecko.com/coins/images/325/small/Tether.png',
    price_ngn: 1588,
    price_ghs: 16.73,
    price_bwp: 13.6,
    price_xof: 932,
    price_sll: 22200,
    change: 0.1,
  },
]

export const CURRENCY_OPTIONS = [
  {
    code: 'NGN',
    name: 'Nigerian Naira',
    symbol: '₦',
    flag: 'https://flagcdn.com/w20/ng.png',
    priceKey: 'price_ngn',
    buyKey: 'buy_ngn',
    sellKey: 'sell_ngn',
  },
  {
    code: 'GHS',
    name: 'Ghana Cedi',
    symbol: 'GH₵',
    flag: 'https://flagcdn.com/w20/gh.png',
    priceKey: 'price_ghs',
    buyKey: 'buy_ghs',
    sellKey: 'sell_ghs',
  },
  {
    code: 'BWP',
    name: 'Botswana Pula',
    symbol: 'P',
    flag: 'https://flagcdn.com/w20/bw.png',
    priceKey: 'price_bwp',
    buyKey: 'buy_bwp',
    sellKey: 'sell_bwp',
  },
  {
    code: 'XOF',
    name: 'CFA Franc',
    symbol: 'CFA',
    flag: 'https://flagcdn.com/w20/tg.png',
    priceKey: 'price_xof',
    buyKey: 'buy_xof',
    sellKey: 'sell_xof',
  },
  {
    code: 'SLL',
    name: 'Sierra Leonean Leone',
    symbol: 'Le',
    flag: 'https://flagcdn.com/w20/sl.png',
    priceKey: 'price_sll',
    buyKey: 'buy_sll',
    sellKey: 'sell_sll',
  },
]

export const SWAP_RATES = {
  'BTC-USDT': 105320,
  'USDT-BTC': 0.0000095,
}

export const MOCK_BALANCES = {
  BTC: 0.00452,
  USDT: 245.50,
  NGN: 150000,
  GHS: 2500,
  BWP: 1800,
  XOF: 85000,
  SLL: 500000,
}

export const PAYMENT_INSTRUCTIONS = {
  NGN: {
    bankName: 'Guaranty Trust Bank',
    accountNumber: '0123456789',
    accountName: 'Inqoins Limited',
  },
  GHS: {
    bankName: 'Ecobank Ghana',
    accountNumber: '1234567890',
    accountName: 'Inqoins Ghana Limited',
  },
  BWP: {
    bankName: 'First National Bank Botswana',
    accountNumber: '2345678901',
    accountName: 'Inqoins Botswana',
  },
  XOF: {
    bankName: 'Ecobank Togo',
    accountNumber: '3456789012',
    accountName: 'Inqoins West Africa',
  },
  SLL: {
    bankName: 'Rokel Commercial Bank',
    accountNumber: '4567890123',
    accountName: 'Inqoins Sierra Leone',
  },
}

export const MOBILE_MONEY_OPTIONS: Record<string, string[]> = {
  NGN: ['MTN MoMo', 'Airtel Money', 'Glo Money', '9mobile Pay'],
  GHS: ['MTN MoMo', 'Vodafone Cash', 'AirtelTigo Money'],
  BWP: ['Orange Money', 'Mascom MyZaka'],
  XOF: ['Flooz', 'T-Money', 'Wave'],
  SLL: ['Africell Money', 'Orange Money'],
}

export const MOCK_WALLET: CryptoWalletBalance = {
  BTC: 0.00452,
  USDT: 245.50, 
}

export const MOCK_FIAT_BALANCES: Record<string, number> = {
  NGN: 150000,
  GHS: 2500,
  BWP: 1800,
  XOF: 85000,
  SLL: 500000,
}




