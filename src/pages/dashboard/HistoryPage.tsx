// pages/dashboard/History.tsx
import { useState, useEffect } from 'react'
import {
  ArrowDownLeft,
  ArrowUpRight,
  ArrowLeftRight,
  Download,
  Printer,
  FileText,
  X,
  Filter,
  CheckCircle,
  Clock,
  AlertCircle,
  Eye,
  ChevronRight,
} from 'lucide-react'
import { CRYPTO_OPTIONS } from '@/data/mock'
import type { Transaction, TransactionStatus, TransactionType } from '@/types'


// Mock transaction data with number types
export const mockTransactions: Transaction[] = [
  {
    id: '1', type: 'deposit', asset: 'BTC', amount: 0.002, value: 334906, fiatSymbol: '₦', currency: 'NGN',
    status: 'completed', date: '2025-01-15', time: '10:24 AM',
    txHash: '0xabc123...def456', from: 'External Wallet', to: 'Inqoins Wallet', fee: 0.00001,
    rate: 167453200, createdAt: '2025-01-15T10:24:00Z', updatedAt: '2025-01-15T10:24:00Z'
  },
  {
    id: '2', type: 'withdraw', asset: 'USDT', amount: 100, value: 158800, fiatSymbol: '₦', currency: 'NGN',
    status: 'completed', date: '2025-01-14', time: '3:45 PM',
    txHash: '0xdef456...ghi789', from: 'Inqoins Wallet', to: 'External Wallet', fee: 1,
    rate: 1588, createdAt: '2025-01-14T15:45:00Z', updatedAt: '2025-01-14T15:45:00Z'
  },
  {
    id: '3', type: 'deposit', asset: 'USDT', amount: 200, value: 317600, fiatSymbol: '₦', currency: 'NGN',
    status: 'pending', date: '2025-01-13', time: '9:10 AM',
    txHash: '0xghi789...jkl012', from: 'External Wallet', to: 'Inqoins Wallet', fee: 0,
    rate: 1588, createdAt: '2025-01-13T09:10:00Z', updatedAt: '2025-01-13T09:10:00Z'
  },
  {
    id: '4', type: 'withdraw', asset: 'BTC', amount: 0.001, value: 167453, fiatSymbol: '₦', currency: 'NGN',
    status: 'failed', date: '2025-01-12', time: '2:30 PM',
    txHash: '0xjkl012...mno345', from: 'Inqoins Wallet', to: 'External Wallet', fee: 0.0001,
    rate: 167453200, createdAt: '2025-01-12T14:30:00Z', updatedAt: '2025-01-12T14:30:00Z'
  },
  {
    id: '5', type: 'swap', asset: 'BTC → USDT', amount: 0.001, value: 167453, fiatSymbol: '₦', currency: 'NGN',
    status: 'completed', date: '2025-01-11', time: '11:00 AM',
    txHash: '0xmno345...pqr678', from: 'BTC Wallet', to: 'USDT Wallet', fee: 0,
    rate: 65432.50, createdAt: '2025-01-11T11:00:00Z', updatedAt: '2025-01-11T11:00:00Z',
    fromAsset: 'BTC', toAsset: 'USDT'
  },
  {
    id: '6', type: 'trade', asset: 'BTC', amount: 0.005, value: 837266, fiatSymbol: '₦', currency: 'NGN',
    status: 'completed', date: '2025-01-10', time: '9:15 AM',
    txHash: '0xpqr678...stu901', from: 'NGN Wallet', to: 'BTC Wallet', fee: 0,
    rate: 167453200, createdAt: '2025-01-10T09:15:00Z', updatedAt: '2025-01-10T09:15:00Z'
  },
  {
    id: '7', type: 'deposit', asset: 'BTC', amount: 0.003, value: 502359, fiatSymbol: '₦', currency: 'NGN',
    status: 'completed', date: '2025-01-09', time: '4:20 PM',
    txHash: '0xstu901...vwx234', from: 'External Wallet', to: 'Inqoins Wallet', fee: 0.00001,
    rate: 167453200, createdAt: '2025-01-09T16:20:00Z', updatedAt: '2025-01-09T16:20:00Z'
  },
  {
    id: '8', type: 'withdraw', asset: 'USDT', amount: 50, value: 79400, fiatSymbol: '₦', currency: 'NGN',
    status: 'pending', date: '2025-01-08', time: '1:45 PM',
    txHash: '0xvwx234...yza567', from: 'Inqoins Wallet', to: 'External Wallet', fee: 1,
    rate: 1588, createdAt: '2025-01-08T13:45:00Z', updatedAt: '2025-01-08T13:45:00Z'
  },
]

export const statusConfig: Record<TransactionStatus, { icon: React.ReactNode; label: string; className: string }> = {
  completed: { icon: <CheckCircle size={12} />, label: 'Completed', className: 'text-up bg-up-light' },
  pending: { icon: <Clock size={12} />, label: 'Pending', className: 'text-warning bg-warning-light' },
  processing: { icon: <Clock size={12} />, label: 'Processing', className: 'text-blue-600 bg-blue-50' },
  failed: { icon: <AlertCircle size={12} />, label: 'Failed', className: 'text-down bg-down-light' },
  cancelled: { icon: <AlertCircle size={12} />, label: 'Cancelled', className: 'text-ink-muted bg-card-alt' }
}

export const typeConfig: Record<TransactionType, { icon: React.ReactNode; label: string; className: string }> = {
  all: { icon: <FileText size={14} />, label: 'All', className: '' },
  deposit: { icon: <ArrowDownLeft size={14} />, label: 'Deposit', className: 'text-up bg-up-light' },
  withdraw: { icon: <ArrowUpRight size={14} />, label: 'Withdraw', className: 'text-down bg-down-light' },
  trade: { icon: <ArrowLeftRight size={14} />, label: 'Trade', className: 'text-brand bg-brand-light' },
  swap: { icon: <ArrowLeftRight size={14} />, label: 'Swap', className: 'text-purple-600 bg-purple-50' }
}

// Helper function to format currency
const formatCurrency = (amount: number, symbol: string = '₦') => {
  return `${symbol}${amount.toLocaleString(undefined, {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2
  })}`
}

// Helper function to format crypto amount
const formatCryptoAmount = (amount: number, asset: string) => {
  if (asset === 'BTC') {
    return amount.toFixed(8)
  }
  return amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

// Helper function to format asset display
const formatAssetDisplay = (transaction: Transaction) => {
  if (transaction.type === 'swap') {
    return `${transaction.fromAsset || transaction.asset.split('→')[0]} → ${transaction.toAsset || transaction.asset.split('→')[1]}`
  }
  return transaction.asset
}

export default function HistoryPage() {
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null)
  const [showReceiptModal, setShowReceiptModal] = useState(false)
  const [filterType, setFilterType] = useState<TransactionType>('all')
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d' | 'all'>('all')
  const [showFilters, setShowFilters] = useState(false)
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>(mockTransactions)

  // Apply filters whenever filterType or dateRange changes
  useEffect(() => {
    let filtered = [...mockTransactions]

    // Apply type filter
    if (filterType !== 'all') {
      filtered = filtered.filter(tx => tx.type === filterType)
    }

    // Apply date range filter
    if (dateRange !== 'all') {
      const daysMap = { '7d': 7, '30d': 30, '90d': 90 }
      const days = daysMap[dateRange]
      const cutoffDate = new Date()
      cutoffDate.setDate(cutoffDate.getDate() - days)

      filtered = filtered.filter(tx => {
        const txDate = new Date(tx.date)
        return txDate >= cutoffDate
      })
    }

    setFilteredTransactions(filtered)
  }, [filterType, dateRange])

  const stats = {
    totalTransactions: filteredTransactions.length,
    totalVolume: filteredTransactions.reduce((sum, tx) => sum + (tx.amount || 0), 0),
  }

  const openReceipt = (transaction: Transaction) => {
    setSelectedTransaction(transaction)
    setShowReceiptModal(true)
  }

  const handlePrint = () => {
    const printContent = document.getElementById('receipt-content')
    if (printContent) {
      const printWindow = window.open('', '_blank')
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>Transaction Receipt</title>
              <style>
                body { font-family: 'Inter', sans-serif; padding: 40px; max-width: 600px; margin: 0 auto; }
                .receipt { border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; }
                .header { text-align: center; margin-bottom: 24px; }
                .row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #f1f5f9; }
                .label { color: #64748b; font-size: 14px; }
                .value { font-weight: 600; color: #0f172a; }
              </style>
            </head>
            <body>
              <div class="receipt">
                ${printContent.innerHTML}
              </div>
            </body>
          </html>
        `)
        printWindow.document.close()
        printWindow.print()
        printWindow.close()
      }
    }
  }

  const handleDownload = () => {
    const receiptData = selectedTransaction
    const receiptText = `
INQOINS TRANSACTION RECEIPT
------------------------
Transaction ID: ${receiptData?.id}
Date: ${receiptData?.date} at ${receiptData?.time}
Status: ${receiptData?.status.toUpperCase()}
Type: ${receiptData?.type.toUpperCase()}
Asset: ${receiptData?.asset}
Amount: ${formatCryptoAmount(receiptData?.amount || 0, receiptData?.asset || '')} ${receiptData?.asset}
Value: ${formatCurrency(receiptData?.value || 0)}
Transaction Hash: ${receiptData?.txHash || 'N/A'}
Fee: ${receiptData?.fee ? formatCryptoAmount(receiptData.fee, receiptData.asset) + ' ' + receiptData.asset : 'Free'}
From: ${receiptData?.from || 'N/A'}
To: ${receiptData?.to || 'N/A'}
------------------------
Thank you for using Inqoins!
    `
    const blob = new Blob([receiptText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `receipt_${receiptData?.id}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">

      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="font-display text-xl sm:text-2xl font-black text-ink">Transaction History</h1>
        <p className="text-sm text-ink-muted mt-1">
          View and manage all your transactions
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
        <div className="bg-card border border-line rounded-xl p-3 sm:p-4">
          <p className="text-[10px] sm:text-xs text-ink-faint mb-1">Total Transactions</p>
          <p className="text-lg sm:text-2xl font-bold text-ink">{stats.totalTransactions}</p>
        </div>
        <div className="bg-card border border-line rounded-xl p-3 sm:p-4">
          <p className="text-[10px] sm:text-xs text-ink-faint mb-1">Total Volume (BTC)</p>
          <p className="text-lg sm:text-2xl font-bold text-ink">{stats.totalVolume.toFixed(8)}</p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-card border border-line rounded-2xl p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {(['all', 'deposit', 'withdraw', 'trade', 'swap'] as TransactionType[]).map((type) => {
              const config = typeConfig[type]
              return (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all
                    ${filterType === type
                      ? 'bg-brand text-white'
                      : 'bg-page text-ink-muted hover:bg-brand-light hover:text-brand'
                    }`}
                >
                  {type !== 'all' && config.icon}
                  {config.label}
                </button>
              )
            })}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-1.5 text-xs font-semibold text-brand hover:text-brand-hover transition-colors shrink-0 ml-2"
          >
            <Filter size={12} />
            {showFilters ? 'Close' : 'Filter'}
          </button>
        </div>

        {showFilters && (
          <div className="flex flex-wrap gap-3 pt-4 mt-2 border-t border-line">
            {[
              { value: '7d', label: 'Last 7 days' },
              { value: '30d', label: 'Last 30 days' },
              { value: '90d', label: 'Last 90 days' },
              { value: 'all', label: 'All time' },
            ].map((range) => (
              <button
                key={range.value}
                onClick={() => setDateRange(range.value as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all
                  ${dateRange === range.value
                    ? 'bg-brand text-white'
                    : 'bg-page text-ink-muted hover:bg-brand-light hover:text-brand'
                  }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* DESKTOP: Table View (hidden on mobile) */}
      <div className="hidden sm:block bg-card border border-line rounded-2xl overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 px-5 py-3.5 bg-card-alt border-b border-line">
          <div className="col-span-3">
            <p className="text-xs font-bold text-ink-faint uppercase tracking-wider">Transaction</p>
          </div>
          <div className="col-span-2">
            <p className="text-xs font-bold text-ink-faint uppercase tracking-wider">Amount</p>
          </div>
          <div className="col-span-2">
            <p className="text-xs font-bold text-ink-faint uppercase tracking-wider">Value</p>
          </div>
          <div className="col-span-2">
            <p className="text-xs font-bold text-ink-faint uppercase tracking-wider">Date</p>
          </div>
          <div className="col-span-2">
            <p className="text-xs font-bold text-ink-faint uppercase tracking-wider">Status</p>
          </div>
          <div className="col-span-1" />
        </div>

        {/* Table Rows */}
        <div className="flex flex-col divide-y divide-line">
          {filteredTransactions.map((tx) => {
            const type = typeConfig[tx.type]
            const status = statusConfig[tx.status]
            return (
              <div
                key={tx.id}
                className="grid grid-cols-12 gap-4 px-5 py-4 hover:bg-card-alt transition-colors"
              >
                <div className="col-span-3 flex items-center gap-3">
                  <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 ${type.className}`}>
                    {type.icon}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink capitalize">{type.label}</p>
                    <p className="text-xs text-ink-muted">{formatAssetDisplay(tx)}</p>
                  </div>
                </div>
                <div className="col-span-2 flex items-center">
                  <p className="text-sm font-bold text-ink">
                    {formatCryptoAmount(tx.amount, tx.asset)} {tx.asset === 'BTC → USDT' ? '' : tx.asset}
                  </p>
                </div>
                <div className="col-span-2 flex items-center">
                  <p className="text-sm text-ink-muted">{formatCurrency(tx.value)}</p>
                </div>
                <div className="col-span-2 flex flex-col justify-center">
                  <p className="text-sm text-ink">{tx.date}</p>
                  <p className="text-xs text-ink-faint">{tx.time}</p>
                </div>
                <div className="col-span-2 flex items-center">
                  <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2 py-1 rounded-full ${status.className}`}>
                    {status.icon}
                    {status.label}
                  </span>
                </div>
                <div className="col-span-1 flex items-center justify-end">
                  <button
                    onClick={() => openReceipt(tx)}
                    className="text-ink-muted hover:text-brand transition-colors"
                    title="View Receipt"
                  >
                    <Eye size={16} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {filteredTransactions.length === 0 && (
          <div className="text-center py-12">
            <FileText size={48} className="text-ink-faint mx-auto mb-3" />
            <p className="text-ink-muted">No transactions found</p>
            <p className="text-xs text-ink-faint mt-1">Try changing your filters</p>
          </div>
        )}
      </div>

      {/* MOBILE: Card View (Opay style, visible only on mobile) */}
      <div className="sm:hidden space-y-3">
        {filteredTransactions.map((tx) => {
          const type = typeConfig[tx.type]
          const status = statusConfig[tx.status]
          return (
            <div
              key={tx.id}
              onClick={() => openReceipt(tx)}
              className="bg-card border border-line rounded-2xl p-4 hover:bg-card-alt transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${type.className}`}>
                    {type.icon}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink capitalize">{type.label}</p>
                    <p className="text-xs text-ink-muted">{formatAssetDisplay(tx)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-ink">
                    {formatCryptoAmount(tx.amount, tx.asset)} {tx.asset === 'BTC → USDT' ? '' : tx.asset}
                  </p>
                  <p className="text-xs text-ink-muted">{formatCurrency(tx.value)}</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-line">
                <div>
                  <p className="text-xs text-ink-muted">{tx.date}</p>
                  <p className="text-[10px] text-ink-faint">{tx.time}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${status.className}`}>
                    {status.icon}
                    {status.label}
                  </span>
                  <ChevronRight size={14} className="text-ink-faint" />
                </div>
              </div>
            </div>
          )
        })}

        {filteredTransactions.length === 0 && (
          <div className="text-center py-12 bg-card border border-line rounded-2xl">
            <FileText size={48} className="text-ink-faint mx-auto mb-3" />
            <p className="text-ink-muted">No transactions found</p>
            <p className="text-xs text-ink-faint mt-1">Try changing your filters</p>
          </div>
        )}
      </div>

      {/* Receipt Modal - Bottom Sheet */}
      {showReceiptModal && selectedTransaction && (
        <>
          <div
            className="fixed inset-0 z-50 bg-black/50"
            onClick={() => setShowReceiptModal(false)}
          />
          <div className="fixed inset-x-0 bottom-0 z-50 bg-card rounded-t-2xl shadow-xl max-h-[90vh] overflow-y-auto
                    md:inset-0 md:mx-auto md:my-auto md:rounded-2xl md:w-full md:max-w-md md:max-h-[85vh]">

            {/* Header */}
            <div className="sticky top-0 bg-card border-b border-line px-4 sm:px-6 py-4 flex items-center justify-between">
              <div>
                <p className="font-bold text-ink">Transaction Receipt</p>
                <p className="text-xs text-ink-muted">ID: {selectedTransaction.id}</p>
              </div>
              <button
                onClick={() => setShowReceiptModal(false)}
                className="w-8 h-8 rounded-lg border border-line flex items-center justify-center text-ink-muted hover:border-line-dark transition-colors bg-card"
              >
                <X size={16} />
              </button>
            </div>

            {/* Receipt Content */}
            <div id="receipt-content" className="p-4 sm:p-6">
              <div className="text-center border-b border-line pb-4 mb-4">
                <div className="w-12 h-12 mx-auto mb-2">
                  <img src="/logo-icon.png" alt="Inqoins" className="w-full" />
                </div>
                <p className="text-xs text-ink-muted">Official Transaction Receipt</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-ink-muted">Date & Time</span>
                  <span className="text-xs font-semibold text-ink">{selectedTransaction.date} · {selectedTransaction.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-ink-muted">Transaction Type</span>
                  <span className="text-xs font-semibold text-ink capitalize">{selectedTransaction.type}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-ink-muted">Asset</span>
                  <span className="text-xs font-semibold text-ink">{formatAssetDisplay(selectedTransaction)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-ink-muted">Amount</span>
                  <span className="text-sm font-bold text-ink">
                    {formatCryptoAmount(selectedTransaction.amount, selectedTransaction.asset)} {selectedTransaction.asset === 'BTC → USDT' ? '' : selectedTransaction.asset}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-ink-muted">Value</span>
                  <span className="text-sm font-bold text-ink">{formatCurrency(selectedTransaction.value)}</span>
                </div>
                {selectedTransaction.txHash && (
                  <div className="flex justify-between items-start">
                    <span className="text-xs text-ink-muted">Transaction Hash</span>
                    <span className="text-xs font-mono text-ink break-all max-w-[200px] text-right">{selectedTransaction.txHash}</span>
                  </div>
                )}
                {selectedTransaction.from && (
                  <div className="flex justify-between items-start">
                    <span className="text-xs text-ink-muted">From</span>
                    <span className="text-xs text-ink break-all max-w-[200px] text-right">{selectedTransaction.from}</span>
                  </div>
                )}
                {selectedTransaction.to && (
                  <div className="flex justify-between items-start">
                    <span className="text-xs text-ink-muted">To</span>
                    <span className="text-xs text-ink break-all max-w-[200px] text-right">{selectedTransaction.to}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-xs text-ink-muted">Fee</span>
                  <span className="text-xs font-semibold text-up">
                    {selectedTransaction.fee
                      ? `${formatCryptoAmount(selectedTransaction.fee, selectedTransaction.asset)} ${selectedTransaction.asset}`
                      : 'Free'
                    }
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-line">
                  <span className="text-xs text-ink-muted">Status</span>
                  <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${statusConfig[selectedTransaction.status].className}`}>
                    {statusConfig[selectedTransaction.status].icon}
                    {statusConfig[selectedTransaction.status].label}
                  </span>
                </div>
              </div>

              <div className="text-center border-t border-line pt-4 mt-4">
                <p className="text-[10px] text-ink-faint">Thank you for using Inqoins</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="sticky bottom-0 bg-card border-t border-line p-4 sm:p-6 flex gap-3">
              <button
                onClick={handlePrint}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-line text-sm font-semibold text-ink-muted hover:border-brand hover:text-brand transition-colors bg-card"
              >
                <Printer size={14} />
                Print
              </button>
              <button
                onClick={handleDownload}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white text-sm font-bold transition-colors"
              >
                <Download size={14} />
                Download
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}