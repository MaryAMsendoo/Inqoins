import { useState, useEffect, useCallback } from 'react'
import {
  userProfile,
  walletBalances,
  recentTransactions,
  marketData,
  paymentMethods,
  tradeLimits,
  notifications
} from '@/data/mock'
import {
  UserProfile,
  WalletBalance,
  Transaction,
  MarketData,
  PaymentMethod,
  TradeLimits,
  Notification,
  TradeOrder
} from '@/types'

// Custom hook for dashboard functionality
export function useDashboard() {
  const [profile, setProfile] = useState<UserProfile>(userProfile)
  const [balances, setBalances] = useState<WalletBalance[]>(walletBalances)
  const [transactions, setTransactions] = useState<Transaction[]>(recentTransactions)
  const [markets, setMarkets] = useState<MarketData[]>(marketData)
  const [payments, setPayments] = useState<PaymentMethod[]>(paymentMethods)
  const [limits, setLimits] = useState<TradeLimits>(tradeLimits)
  const [notifs, setNotifs] = useState<Notification[]>(notifications)
  const [isLoading, setIsLoading] = useState(false)

  // Simulate API calls with loading states
  const simulateApiCall = useCallback(async (delay: number = 500) => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, delay))
    setIsLoading(false)
  }, [])

  // Update wallet balances
  const updateBalance = useCallback((symbol: string, amount: number, type: 'add' | 'subtract') => {
    setBalances(prev => prev.map(balance => {
      if (balance.symbol === symbol) {
        const newAvailable = type === 'add'
          ? balance.available + amount
          : Math.max(0, balance.available - amount)
        return {
          ...balance,
          available: newAvailable,
          value: newAvailable * (balance.symbol === 'NGN' ? 1 : balance.value / balance.available)
        }
      }
      return balance
    }))
  }, [])

  // Add new transaction
  const addTransaction = useCallback((transaction: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: `tx_${Date.now()}`,
      date: new Date().toISOString()
    }
    setTransactions(prev => [newTransaction, ...prev])

    // Update trade limits
    if (transaction.type === 'buy' || transaction.type === 'sell') {
      setLimits(prev => ({
        ...prev,
        usedToday: prev.usedToday + transaction.value,
        usedMonth: prev.usedMonth + transaction.value
      }))
    }

    return newTransaction
  }, [])

  // Mark notification as read
  const markNotificationRead = useCallback((id: string) => {
    setNotifs(prev => prev.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    ))
  }, [])

  // Simulate price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMarkets(prev => prev.map(market => ({
        ...market,
        price: market.price * (1 + (Math.random() - 0.5) * 0.01), // ±0.5% change
        change24h: market.change24h + (Math.random() - 0.5) * 0.1
      })))
    }, 5000) // Update every 5 seconds

    return () => clearInterval(interval)
  }, [])

  return {
    profile,
    balances,
    transactions,
    markets,
    payments,
    limits,
    notifications: notifs,
    isLoading,
    updateBalance,
    addTransaction,
    markNotificationRead,
    simulateApiCall
  }
}

// Hook for trade functionality
export function useTrade() {
  const [orders, setOrders] = useState<TradeOrder[]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  const createOrder = useCallback(async (orderData: Omit<TradeOrder, 'id' | 'status' | 'createdAt'>) => {
    setIsProcessing(true)

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    const newOrder: TradeOrder = {
      ...orderData,
      id: `order_${Date.now()}`,
      status: 'processing',
      createdAt: new Date().toISOString()
    }

    setOrders(prev => [newOrder, ...prev])

    // Simulate completion after 3 seconds
    setTimeout(() => {
      setOrders(prev => prev.map(order =>
        order.id === newOrder.id
          ? { ...order, status: 'completed', completedAt: new Date().toISOString() }
          : order
      ))
    }, 3000)

    setIsProcessing(false)
    return newOrder
  }, [])

  return {
    orders,
    isProcessing,
    createOrder
  }
}

// Hook for wallet functionality
export function useWallet() {
  const [selectedAsset, setSelectedAsset] = useState<string>('BTC')
  const [transferAmount, setTransferAmount] = useState('')
  const [recipient, setRecipient] = useState('')

  const initiateTransfer = useCallback(async (fromAsset: string, toAsset: string, amount: number) => {
    // Simulate transfer logic
    console.log(`Transferring ${amount} ${fromAsset} to ${toAsset}`)
    return { success: true, txId: `transfer_${Date.now()}` }
  }, [])

  return {
    selectedAsset,
    transferAmount,
    recipient,
    setSelectedAsset,
    setTransferAmount,
    setRecipient,
    initiateTransfer
  }
}