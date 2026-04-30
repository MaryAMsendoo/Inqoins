export interface CryptoPrice {
  id: string
  name: string
  symbol: string
  price: number
  change24h: number
  currency: string
  flag: string
}

export interface Country {
  name: string
  flag: string
  currency: string
  code: string
}

export interface Feature {
  id: string
  icon: string
  title: string
  description: string
}

export interface Stat {
  value: string
  label: string
}

export interface NavLink {
  label: string
  href: string
}

// DASHBOARD TYPES
export interface UserProfile {
  name: string
  email: string
  avatar: string
  country: string
  kycStatus: 'pending' | 'verified' | 'rejected'
  accountType: string
  memberSince: string
  lastLogin: string
}

export interface WalletBalance {
  symbol: string
  name: string
  available: number
  locked: number
  value: number
  change24h: number
  icon: string
}

export interface Transaction {
  id: string
  type: 'buy' | 'sell' | 'swap' | 'deposit' | 'withdrawal'
  asset: string
  amount: number
  value: number
  currency: string
  status: 'pending' | 'completed' | 'failed' | 'cancelled'
  date: string
  fee: number
  paymentMethod: string
}

export interface MarketData {
  symbol: string
  name: string
  price: number
  change24h: number
  volume24h: number
  marketCap: number
  icon: string
}

export interface PaymentMethod {
  id: string
  name: string
  description: string
  icon: string
  supported: boolean
  fee: number
  limits: {
    min: number
    max: number
  }
}

export interface TradeLimits {
  daily: number
  monthly: number
  usedToday: number
  usedMonth: number
}

export interface Notification {
  id: string
  type: 'trade' | 'security' | 'system' | 'promotion'
  title: string
  message: string
  read: boolean
  date: string
}

export interface TradeOrder {
  id: string
  type: 'buy' | 'sell' | 'swap'
  fromAsset: string
  toAsset: string
  fromAmount: number
  toAmount: number
  rate: number
  fee: number
  status: 'pending' | 'processing' | 'completed' | 'failed'
  createdAt: string
  completedAt?: string
}

export interface QuickAction {
  id: string
  label: string
  icon: string
  action: () => void
  disabled?: boolean
}