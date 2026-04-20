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