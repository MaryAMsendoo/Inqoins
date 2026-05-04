// types/index.ts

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

// Enums / Union Types 

export type TradeSide = 'Buy' | 'Sell' | 'Swap'
export type TradeType = 'buy' | 'sell' | 'swap' | 'deposit' | 'withdrawal'
export type TransactionStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled'
export type TransactionType = 'all' | 'deposit' | 'withdraw' | 'trade' | 'swap'
export type PaymentMethodType = 'bank_transfer' | 'mobile_money' | 'ussd' | 'card'
export type KycStatus = 'pending' | 'verified' | 'rejected'
export type NotificationType = 'trade' | 'security' | 'system' | 'promotion'

// User 

export interface UserProfile {
  name: string
  email: string
  avatar: string
  country: string
  kycStatus: KycStatus
  accountType: string
  memberSince: string
  lastLogin: string
}

// Wallet 

export interface CryptoWalletBalance {
  BTC: number
  USDT: number
}

export interface WalletAsset {
  symbol: string
  name: string
  available: number
  locked: number
  valueInFiat: number
  change24h: number
  logo: string
}

// Transactions - Updated to match your mock data
export interface Transaction {
  id: string
  type: TransactionType
  asset: string
  amount: number
  value: number
  currency: string
  fiatSymbol: string
  status: TransactionStatus
  date: string
  time: string
  txHash?: string
  from?: string
  to?: string
  fee?: number
  rate?: number
  createdAt?: string
  updatedAt?: string
  fromAsset?: string
  toAsset?: string
  paymentMethod?: string
  paymentReference?: string
  bankDetails?: BankDetails
}

// Trade 

export interface TradeOrder {
  id: string
  type: TradeType
  fromAsset: string
  toAsset: string
  fromAmount: number
  toAmount: number
  rate: number
  fee: number
  status: TransactionStatus
  createdAt: string
  completedAt?: string
}

export interface TradeLimits {
  daily: number
  monthly: number
  usedToday: number
  usedMonth: number
}

// Payment 

export interface BankDetails {
  bankName: string
  accountNumber: string
  accountName: string
}

export interface PaymentInstruction {
  bankName: string
  accountNumber: string
  accountName: string
  amount: number
  currency: string
  reference: string
  expiresAt: number
}

export interface PaymentMethodOption {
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

// Market Data

export interface MarketData {
  symbol: string
  name: string
  price: number
  change24h: number
  volume24h: number
  logo: string
}

// Notifications

export interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  read: boolean
  createdAt: string
}

// UI 

export interface QuickAction {
  id: string
  label: string
  icon: string
  action: () => void
  disabled?: boolean
}

// Currency / Crypto Options 

export interface CurrencyOption {
  code: string
  name: string
  symbol: string
  flag: string
  priceKey: string
  buyKey: string
  sellKey: string
}

export interface CryptoOption {
  symbol: string
  name: string
  logo: string
  change: number
  price_ngn: number
  price_ghs: number
  price_bwp: number
  price_xof: number
  price_sll: number
}