import DashboardLayout from '@/pages/dashboard/DashboardLayout'
import OverviewPage from '@/pages/dashboard/OverviewPage'
import TradePage from '@/pages/dashboard/TradePage'
import WalletPage from '@/pages/dashboard/WalletPage'
import HistoryPage from '@/pages/dashboard/HistoryPage'
import SettingsPage from '@/pages/dashboard/SettingsPage'
import VerificationPage from '@/pages/dashboard/VerificationPage'
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import RatePage from '@/pages/dashboard/RatePage'
import RatesPage from '@/pages/dashboard/RatePage'

export default function DashboardRoute() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route index element={<OverviewPage />} />
        <Route path="overview" element={<OverviewPage />} />
        <Route path="trade" element={<TradePage />} />
        <Route path="rate" element={<RatesPage />} />
        <Route path="wallet" element={<WalletPage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="verification" element={<VerificationPage />} />
      </Route>
    </Routes>
  )
}
