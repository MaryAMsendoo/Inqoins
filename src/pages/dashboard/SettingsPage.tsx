// pages/dashboard/Settings.tsx
import { useState } from 'react'
import {
  User,
  Lock,
  Bell,
  Shield,
  Globe,
  Smartphone,
  CreditCard,
  Building2,
  ChevronRight,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Copy,
  ArrowLeftRight,
  Mail,
  Phone,
  MapPin,
  Save,
  Camera,
  Plus,
  Trash2,
  X,
  Settings,
  Languages,
  Clock,
  AlertTriangle,
} from 'lucide-react'
import { userProfile } from '@/data/mock'
import { toast } from '@/lib/toast'

type SettingsTab = 'account' | 'profile' | 'security' | 'notifications' | 'api' | 'payment-methods'

// Helper function to generate mock API key
const generateMockAPIKey = (permissions: string[]): string => {
  const prefix = permissions.includes('withdraw') ? 'sk_live' : 'pk_test'
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < 32; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return `${prefix}_${result}`
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('account')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  // Account settings state
  const [accountData, setAccountData] = useState({
    accountType: 'individual',
    language: 'en',
    timezone: 'Africa/Lagos',
    currency: 'NGN',
    theme: 'system',
    emailNotifications: true,
    twoFactorRequired: false,
  })

  // Profile settings state
  const [profileData, setProfileData] = useState({
    firstName: userProfile.name.split(' ')[0] || '',
    lastName: userProfile.name.split(' ')[1] || '',
    email: userProfile.email,
    phone: '+234 123 456 7890',
    country: userProfile.country,
    city: 'Makurdi',
    address: '123 Main Street, High level, Makurdi',
  })

  // Security settings state
  const [securityData, setSecurityData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)
  const [show2FASetup, setShow2FASetup] = useState(false)
  const [twoFactorCode, setTwoFactorCode] = useState('')

  // Notification settings state
  const [notifications, setNotifications] = useState({
    email: {
      tradeConfirmations: true,
      securityAlerts: true,
      marketing: false,
      newsletter: true,
    },
    push: {
      tradeConfirmations: true,
      securityAlerts: true,
      priceAlerts: false,
    },
    sms: {
      securityAlerts: true,
      tradeConfirmations: false,
    },
  })

  // Payment methods state
  const [paymentMethods, setPaymentMethods] = useState([
    { id: '1', type: 'bank', name: 'Guaranty Trust Bank', accountNumber: '****1234', isDefault: true, icon: Building2 },
    { id: '2', type: 'momo', name: 'MTN Mobile Money', accountNumber: '****5678', isDefault: false, icon: Smartphone },
    { id: '3', type: 'card', name: 'Visa Card', accountNumber: '****9012', isDefault: false, icon: CreditCard },
  ])

  // API keys state
  const [apiKeys, setApiKeys] = useState<{
    id: string
    name: string
    key: string
    created: string
    lastUsed: string
    active: boolean
    permissions: string[]
  }[]>([
    { 
      id: '1', 
      name: 'Production Key', 
      key: 'pk_live_abc123def456ghi789jkl012mno345', 
      created: '2024-01-15', 
      lastUsed: '2024-01-20', 
      active: true,
      permissions: ['read', 'trade']
    },
    { 
      id: '2', 
      name: 'Test Key', 
      key: 'pk_test_xyz789uvw456rst123qrs789tuv456', 
      created: '2024-01-10', 
      lastUsed: '2024-01-18', 
      active: true,
      permissions: ['read']
    },
  ])

  // Create API Key form state
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newKeyName, setNewKeyName] = useState('')
  const [newKeyPermissions, setNewKeyPermissions] = useState<string[]>(['read'])
  const [generatedKey, setGeneratedKey] = useState<string | null>(null)

  const handleAccountUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    toast.success('Account settings updated successfully!')
    setIsLoading(false)
  }

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    toast.success('Profile updated successfully!')
    setIsLoading(false)
  }

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    if (securityData.newPassword !== securityData.confirmPassword) {
      toast.error('New passwords do not match')
      return
    }
    if (securityData.newPassword.length < 8) {
      toast.error('Password must be at least 8 characters')
      return
    }
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    toast.success('Password changed successfully!')
    setSecurityData({ currentPassword: '', newPassword: '', confirmPassword: '' })
    setIsLoading(false)
  }

  const handleEnable2FA = async () => {
    if (show2FASetup) {
      if (twoFactorCode.length === 6) {
        setIsLoading(true)
        await new Promise(resolve => setTimeout(resolve, 1500))
        setTwoFactorEnabled(true)
        setShow2FASetup(false)
        setTwoFactorCode('')
        toast.success('2FA enabled successfully!')
        setIsLoading(false)
      }
    } else {
      setShow2FASetup(true)
    }
  }

  const handleDeleteAccount = async () => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    toast.error('Account deletion request submitted. We will contact you shortly.')
    setShowDeleteConfirm(false)
    setIsLoading(false)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard!')
  }

  // Create new API key
  const handleCreateAPIKey = () => {
    if (!newKeyName.trim()) {
      toast.error('Please enter a key name')
      return
    }
    
    if (newKeyPermissions.length === 0) {
      toast.error('Please select at least one permission')
      return
    }
    
    const newKey = {
      id: Date.now().toString(),
      name: newKeyName,
      key: generateMockAPIKey(newKeyPermissions),
      created: new Date().toISOString().split('T')[0],
      lastUsed: 'Never',
      active: true,
      permissions: [...newKeyPermissions]
    }
    
    setApiKeys(prev => [...prev, newKey])
    setGeneratedKey(newKey.key)
    setNewKeyName('')
    setNewKeyPermissions(['read'])
    setShowCreateForm(false)
    
    toast.success('API key created! Copy it now - it won\'t be shown again.')
    
    setTimeout(() => setGeneratedKey(null), 15000)
  }

  const togglePermission = (permissionId: string) => {
    setNewKeyPermissions(prev => {
      if (prev.includes(permissionId)) {
        return prev.filter(p => p !== permissionId)
      } else {
        return [...prev, permissionId]
      }
    })
  }

  const revokeAPIKey = async (id: string) => {
    setApiKeys(prev => prev.filter(key => key.id !== id))
    toast.success('API key revoked')
  }

  const addPaymentMethod = () => {
    toast.info('This feature is coming soon')
  }

  const removePaymentMethod = (id: string) => {
    setPaymentMethods(prev => prev.filter(method => method.id !== id))
    toast.success('Payment method removed')
  }

  const setDefaultPaymentMethod = (id: string) => {
    setPaymentMethods(prev => prev.map(method => ({
      ...method,
      isDefault: method.id === id
    })))
    toast.success('Default payment method updated')
  }

  const tabConfig = [
    { id: 'account' as SettingsTab, label: 'Account', icon: Settings },
    { id: 'profile' as SettingsTab, label: 'Profile', icon: User },
    { id: 'security' as SettingsTab, label: 'Security', icon: Lock },
    { id: 'notifications' as SettingsTab, label: 'Notifications', icon: Bell },
    { id: 'api' as SettingsTab, label: 'API Keys', icon: ArrowLeftRight },
    { id: 'payment-methods' as SettingsTab, label: 'Payment Methods', icon: CreditCard },
  ]

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">

      {/* Generated Key Success Modal */}
      {generatedKey && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-card rounded-2xl w-full max-w-md shadow-xl overflow-hidden">
            <div className="border-b border-line px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-ink text-lg">API Key Generated</h3>
                <p className="text-xs text-ink-muted">Copy your new API key now</p>
              </div>
              <button
                onClick={() => setGeneratedKey(null)}
                className="w-8 h-8 rounded-lg border border-line flex items-center justify-center text-ink-muted hover:border-line-dark"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-6">
              <div className="bg-warning-light border border-warning rounded-xl p-4 mb-4">
                <div className="flex items-start gap-2">
                  <AlertCircle size={14} className="text-warning shrink-0 mt-0.5" />
                  <p className="text-xs text-ink-muted">
                    This is the <strong className="text-ink">only time</strong> this API key will be displayed. 
                    Make sure to copy it and store it safely.
                  </p>
                </div>
              </div>
              <div className="bg-card-alt border border-line rounded-xl p-3 mb-4">
                <code className="text-xs text-ink font-mono break-all">{generatedKey}</code>
              </div>
              <button
                onClick={() => copyToClipboard(generatedKey)}
                className="w-full flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover text-white font-bold text-sm py-3 rounded-xl transition-colors"
              >
                <Copy size={14} />
                Copy API Key
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Account Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-card rounded-2xl w-full max-w-md shadow-xl overflow-hidden">
            <div className="border-b border-line px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-ink text-lg">Delete Account</h3>
                <p className="text-xs text-ink-muted">This action cannot be undone</p>
              </div>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="w-8 h-8 rounded-lg border border-line flex items-center justify-center text-ink-muted hover:border-line-dark"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-6">
              <div className="bg-down-light border border-down/20 rounded-xl p-4 mb-4">
                <div className="flex items-start gap-2">
                  <AlertTriangle size={14} className="text-down shrink-0 mt-0.5" />
                  <p className="text-xs text-ink-muted">
                    Deleting your account will permanently remove all your data, including:
                  </p>
                </div>
                <ul className="mt-2 space-y-1 text-xs text-ink-muted list-disc list-inside">
                  <li>All transaction history</li>
                  <li>Wallet balances (if any)</li>
                  <li>API keys and settings</li>
                  <li>Personal information</li>
                </ul>
              </div>
              <p className="text-xs text-ink-muted mb-4">
                Please contact support if you have any pending withdrawals or issues before proceeding.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 py-2.5 rounded-xl border border-line text-sm font-semibold text-ink-muted hover:border-line-dark transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteAccount}
                  disabled={isLoading}
                  className="flex-1 py-2.5 rounded-xl bg-down hover:bg-down/80 text-white text-sm font-bold transition-colors"
                >
                  {isLoading ? 'Processing...' : 'Delete Account'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="font-display text-xl sm:text-2xl font-black text-ink">Settings</h1>
        <p className="text-sm text-ink-muted mt-1">
          Manage your account preferences and security
        </p>
      </div>

      {/* Settings Layout */}
      <div className="flex flex-col lg:flex-row gap-6">

        {/* Sidebar Tabs */}
        <div className="lg:w-64 shrink-0">
          <div className="bg-card border border-line rounded-2xl overflow-hidden sticky top-6">
            {tabConfig.map((tab, index) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3.5 transition-all
                    ${activeTab === tab.id
                      ? 'bg-brand-light text-brand border-l-4 border-brand'
                      : 'text-ink-muted hover:bg-card-alt hover:text-ink'
                    }
                    ${index !== 0 ? 'border-t border-line' : ''}
                  `}
                >
                  <Icon size={18} />
                  <span className="text-sm font-semibold flex-1 text-left">{tab.label}</span>
                  <ChevronRight size={14} className={activeTab === tab.id ? 'opacity-100' : 'opacity-0'} />
                </button>
              )
            })}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1">

          {/* ACCOUNT SETTINGS - New Tab */}
          {activeTab === 'account' && (
            <div className="bg-card border border-line rounded-2xl overflow-hidden">
              <div className="border-b border-line px-6 py-4">
                <h2 className="text-lg font-bold text-ink">Account Settings</h2>
                <p className="text-xs text-ink-muted">Manage your account preferences</p>
              </div>

              <form onSubmit={handleAccountUpdate} className="p-6 space-y-5">
                {/* Account Type */}
                <div>
                  <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                    Account Type
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'individual', label: 'Individual', description: 'Personal trading account' },
                      { id: 'business', label: 'Business', description: 'Corporate or business account' },
                    ].map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setAccountData(prev => ({ ...prev, accountType: type.id }))}
                        className={`p-3 rounded-xl border text-left transition-all
                          ${accountData.accountType === type.id
                            ? 'border-brand bg-brand-light'
                            : 'border-line bg-card hover:border-brand'
                          }`}
                      >
                        <p className="text-sm font-semibold text-ink">{type.label}</p>
                        <p className="text-xs text-ink-muted mt-0.5">{type.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Language Preference */}
                <div>
                  <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                    Language
                  </label>
                  <div className="relative">
                    <Languages size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                    <select
                      value={accountData.language}
                      onChange={(e) => setAccountData(prev => ({ ...prev, language: e.target.value }))}
                      className="w-full bg-card-alt border border-line rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors appearance-none"
                    >
                      <option value="en">English</option>
                      <option value="fr">Français (Coming Soon)</option>
                      <option value="pt">Português (Coming Soon)</option>
                    </select>
                  </div>
                </div>

                {/* Timezone */}
                <div>
                  <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                    Timezone
                  </label>
                  <div className="relative">
                    <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                    <select
                      value={accountData.timezone}
                      onChange={(e) => setAccountData(prev => ({ ...prev, timezone: e.target.value }))}
                      className="w-full bg-card-alt border border-line rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors appearance-none"
                    >
                      <option value="Africa/Lagos">West Africa Time (WAT) - Lagos</option>
                      <option value="Africa/Accra">Greenwich Mean Time (GMT) - Accra</option>
                      <option value="Africa/Johannesburg">South Africa Standard Time - Johannesburg</option>
                      <option value="Africa/Nairobi">East Africa Time (EAT) - Nairobi</option>
                    </select>
                  </div>
                </div>

                {/* Preferred Currency */}
                <div>
                  <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                    Preferred Currency
                  </label>
                  <div className="relative">
                    <Globe size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                    <select
                      value={accountData.currency}
                      onChange={(e) => setAccountData(prev => ({ ...prev, currency: e.target.value }))}
                      className="w-full bg-card-alt border border-line rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors appearance-none"
                    >
                      <option value="NGN">Nigerian Naira (₦)</option>
                      <option value="GHS">Ghana Cedi (GH₵)</option>
                      <option value="BWP">Botswana Pula (P)</option>
                      <option value="USD">US Dollar ($)</option>
                    </select>
                  </div>
                </div>                

                {/* Account Status */}
                <div className="bg-card-alt border border-line rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-sm font-semibold text-ink">Account Status</p>
                      <p className="text-xs text-ink-muted">Your account verification level</p>
                    </div>
                    <span className="text-xs font-bold text-up bg-up-light px-2 py-1 rounded-full">
                      Level 2 Verified
                    </span>
                  </div>
                  <div className="w-full bg-line rounded-full h-1.5 mb-2">
                    <div className="bg-up rounded-full h-1.5 w-2/3" />
                  </div>
                  <p className="text-xs text-ink-muted">
                    Upgrade to Level 3 for higher limits and additional features
                  </p>
                </div>

                {/* Danger Zone */}
                <div className="border border-down/30 rounded-xl p-4 bg-down-light/20">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle size={16} className="text-down" />
                    <p className="text-sm font-bold text-down">Danger Zone</p>
                  </div>
                  <p className="text-xs text-ink-muted mb-3">
                    Once you delete your account, there is no going back. Please be certain.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowDeleteConfirm(true)}
                    className="text-sm font-semibold text-down hover:text-down/80 transition-colors"
                  >
                    Delete Account →
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover disabled:opacity-50 text-white font-bold text-sm py-3 rounded-xl transition-colors"
                >
                  <Save size={16} />
                  {isLoading ? 'Saving...' : 'Save Account Settings'}
                </button>
              </form>
            </div>
          )}

          {/* PROFILE SETTINGS - Existing */}
          {activeTab === 'profile' && (
            <div className="bg-card border border-line rounded-2xl overflow-hidden">
              <div className="border-b border-line px-6 py-4">
                <h2 className="text-lg font-bold text-ink">Profile Settings</h2>
                <p className="text-xs text-ink-muted">Manage your personal information</p>
              </div>

              <form onSubmit={handleProfileUpdate} className="p-6 space-y-5">
                <div className="flex items-center justify-center mb-4">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-900 to-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                      {profileData.firstName[0]}{profileData.lastName[0]}
                    </div>
                    <button
                      type="button"
                      className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center border-2 border-card"
                    >
                      <Camera size={14} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                      First Name
                    </label>
                    <input
                      type="text"
                      value={profileData.firstName}
                      onChange={(e) => setProfileData(prev => ({ ...prev, firstName: e.target.value }))}
                      className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={profileData.lastName}
                      onChange={(e) => setProfileData(prev => ({ ...prev, lastName: e.target.value }))}
                      className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                      <input
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full bg-card-alt border border-line rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                      <input
                        type="tel"
                        value={profileData.phone}
                        onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full bg-card-alt border border-line rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                      Country
                    </label>
                    <div className="relative">
                      <Globe size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                      <select
                        value={profileData.country}
                        onChange={(e) => setProfileData(prev => ({ ...prev, country: e.target.value }))}
                        className="w-full bg-card-alt border border-line rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors appearance-none"
                      >
                        <option value="">Select country</option>
                        <option value="Nigeria">Nigeria</option>
                        <option value="Ghana">Ghana</option>
                        <option value="Botswana">Botswana</option>
                        <option value="Togo">Togo</option>
                        <option value="Benin">Benin</option>
                        <option value="Sierra Leone">Sierra Leone</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                      City
                    </label>
                    <div className="relative">
                      <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                      <input
                        type="text"
                        value={profileData.city}
                        onChange={(e) => setProfileData(prev => ({ ...prev, city: e.target.value }))}
                        className="w-full bg-card-alt border border-line rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                    Address
                  </label>
                  <div className="relative">
                    <MapPin size={16} className="absolute left-3 top-3 text-ink-muted" />
                    <textarea
                      value={profileData.address}
                      onChange={(e) => setProfileData(prev => ({ ...prev, address: e.target.value }))}
                      rows={2}
                      className="w-full bg-card-alt border border-line rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover disabled:opacity-50 text-white font-bold text-sm py-3 rounded-xl transition-colors"
                >
                  <Save size={16} />
                  {isLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </div>
          )}

          {/* SECURITY SETTINGS - Existing */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              {/* Change Password */}
              <div className="bg-card border border-line rounded-2xl overflow-hidden">
                <div className="border-b border-line px-6 py-4">
                  <h2 className="text-lg font-bold text-ink">Change Password</h2>
                  <p className="text-xs text-ink-muted">Update your password regularly to stay secure</p>
                </div>

                <form onSubmit={handlePasswordChange} className="p-6 space-y-4">
                  <div>
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                      Current Password
                    </label>
                    <div className="relative">
                      <input
                        type={showCurrentPassword ? 'text' : 'password'}
                        value={securityData.currentPassword}
                        onChange={(e) => setSecurityData(prev => ({ ...prev, currentPassword: e.target.value }))}
                        className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 pr-10 text-sm text-ink outline-none focus:border-brand transition-colors"
                        placeholder="Enter current password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted"
                      >
                        {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={securityData.newPassword}
                        onChange={(e) => setSecurityData(prev => ({ ...prev, newPassword: e.target.value }))}
                        className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 pr-10 text-sm text-ink outline-none focus:border-brand transition-colors"
                        placeholder="Enter new password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    <p className="text-[10px] text-ink-faint mt-1">Minimum 8 characters with letters and numbers</p>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={securityData.confirmPassword}
                        onChange={(e) => setSecurityData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                        className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 pr-10 text-sm text-ink outline-none focus:border-brand transition-colors"
                        placeholder="Confirm new password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted"
                      >
                        {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-brand hover:bg-brand-hover disabled:opacity-50 text-white font-bold text-sm py-3 rounded-xl transition-colors"
                  >
                    {isLoading ? 'Updating...' : 'Update Password'}
                  </button>
                </form>
              </div>

              {/* Two-Factor Authentication */}
              <div className="bg-card border border-line rounded-2xl overflow-hidden">
                <div className="border-b border-line px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-bold text-ink">Two-Factor Authentication (2FA)</h2>
                      <p className="text-xs text-ink-muted">Add an extra layer of security to your account</p>
                    </div>
                    {twoFactorEnabled && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-up bg-up-light px-2 py-1 rounded-full">
                        <CheckCircle size={12} /> Enabled
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  {!twoFactorEnabled ? (
                    !show2FASetup ? (
                      <div className="text-center">
                        <Shield size={48} className="text-ink-faint mx-auto mb-3" />
                        <p className="text-sm text-ink-muted mb-4">
                          Protect your account with 2FA. You'll need to enter a code from your authenticator app when logging in.
                        </p>
                        <button
                          onClick={handleEnable2FA}
                          className="bg-brand hover:bg-brand-hover text-white font-bold text-sm py-2.5 px-6 rounded-xl transition-colors"
                        >
                          Enable 2FA
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="bg-card-alt border border-line rounded-xl p-4 text-center">
                          <p className="text-xs text-ink-muted mb-2">Scan QR code with Google Authenticator</p>
                          <div className="w-40 h-40 bg-white rounded-xl mx-auto mb-3 flex items-center justify-center border border-line">
                            <div className="w-32 h-32 bg-gradient-to-r from-purple-900 to-blue-600 flex items-center justify-center text-white text-xs">
                              QR Code
                            </div>
                          </div>
                          <p className="text-xs font-mono text-ink bg-card px-3 py-2 rounded-lg">INQOINS:JD1234567890</p>
                          <button
                            onClick={() => copyToClipboard('INQOINS:JD1234567890')}
                            className="text-xs text-brand mt-2 inline-flex items-center gap-1"
                          >
                            <Copy size={12} /> Copy key
                          </button>
                        </div>
                        <div>
                          <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                            Verification Code
                          </label>
                          <input
                            type="text"
                            value={twoFactorCode}
                            onChange={(e) => setTwoFactorCode(e.target.value)}
                            placeholder="Enter 6-digit code"
                            maxLength={6}
                            className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors text-center text-lg tracking-widest"
                          />
                        </div>
                        <div className="flex gap-3">
                          <button
                            onClick={() => setShow2FASetup(false)}
                            className="flex-1 py-2.5 rounded-xl border border-line text-sm font-semibold text-ink-muted hover:border-line-dark transition-colors"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={handleEnable2FA}
                            disabled={twoFactorCode.length !== 6 || isLoading}
                            className="flex-1 py-2.5 rounded-xl bg-brand hover:bg-brand-hover disabled:opacity-50 text-white text-sm font-bold transition-colors"
                          >
                            {isLoading ? 'Verifying...' : 'Verify & Enable'}
                          </button>
                        </div>
                      </div>
                    )
                  ) : (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-up-light flex items-center justify-center">
                          <Shield size={18} className="text-up" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-ink">2FA is enabled</p>
                          <p className="text-xs text-ink-muted">Your account is protected</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setTwoFactorEnabled(false)}
                        className="text-sm text-down hover:text-down/80 font-semibold"
                      >
                        Disable
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Sessions / Devices */}
              <div className="bg-card border border-line rounded-2xl overflow-hidden">
                <div className="border-b border-line px-6 py-4">
                  <h2 className="text-lg font-bold text-ink">Active Sessions</h2>
                  <p className="text-xs text-ink-muted">Manage devices where you're logged in</p>
                </div>
                <div className="divide-y divide-line">
                  {[
                    { device: 'Chrome on Windows', location: 'Lagos, Nigeria', lastActive: 'Current session', isCurrent: true },
                    { device: 'Safari on iPhone', location: 'Lagos, Nigeria', lastActive: '2 hours ago', isCurrent: false },
                    { device: 'Firefox on Mac', location: 'Accra, Ghana', lastActive: '2 days ago', isCurrent: false },
                  ].map((session, i) => (
                    <div key={i} className="flex items-center justify-between p-4">
                      <div>
                        <p className="text-sm font-semibold text-ink">{session.device}</p>
                        <p className="text-xs text-ink-muted">{session.location} · {session.lastActive}</p>
                      </div>
                      {session.isCurrent ? (
                        <span className="text-xs text-up">Current session</span>
                      ) : (
                        <button className="text-xs text-down hover:text-down/80 font-semibold">
                          Revoke
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <div className="border-t border-line px-6 py-4">
                  <button className="w-full text-center text-sm font-semibold text-down hover:text-down/80 transition-colors">
                    Log out all other devices
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* NOTIFICATION SETTINGS - Existing */}
          {activeTab === 'notifications' && (
            <div className="bg-card border border-line rounded-2xl overflow-hidden">
              <div className="border-b border-line px-6 py-4">
                <h2 className="text-lg font-bold text-ink">Notification Preferences</h2>
                <p className="text-xs text-ink-muted">Choose how you want to be notified</p>
              </div>

              <div className="divide-y divide-line">
                {/* Email Notifications */}
                <div className="p-6">
                  <h3 className="text-sm font-bold text-ink mb-4 flex items-center gap-2">
                    <Mail size={16} className="text-brand" />
                    Email Notifications
                  </h3>
                  <div className="space-y-3">
                    {Object.entries(notifications.email).map(([key, value]) => (
                      <label key={key} className="flex items-center justify-between cursor-pointer">
                        <span className="text-sm text-ink-muted capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        <div className="relative">
                          <input
                            type="checkbox"
                            checked={value}
                            onChange={() => setNotifications(prev => ({
                              ...prev,
                              email: { ...prev.email, [key]: !value }
                            }))}
                            className="sr-only peer"
                          />
                          <div className="w-10 h-5 bg-line rounded-full peer peer-checked:bg-brand transition-colors" />
                          <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5" />
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Push Notifications */}
                <div className="p-6">
                  <h3 className="text-sm font-bold text-ink mb-4 flex items-center gap-2">
                    <Smartphone size={16} className="text-brand" />
                    Push Notifications
                  </h3>
                  <div className="space-y-3">
                    {Object.entries(notifications.push).map(([key, value]) => (
                      <label key={key} className="flex items-center justify-between cursor-pointer">
                        <span className="text-sm text-ink-muted capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        <div className="relative">
                          <input
                            type="checkbox"
                            checked={value}
                            onChange={() => setNotifications(prev => ({
                              ...prev,
                              push: { ...prev.push, [key]: !value }
                            }))}
                            className="sr-only peer"
                          />
                          <div className="w-10 h-5 bg-line rounded-full peer peer-checked:bg-brand transition-colors" />
                          <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5" />
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* SMS Notifications */}
                <div className="p-6">
                  <h3 className="text-sm font-bold text-ink mb-4 flex items-center gap-2">
                    <Phone size={16} className="text-brand" />
                    SMS Notifications
                  </h3>
                  <div className="space-y-3">
                    {Object.entries(notifications.sms).map(([key, value]) => (
                      <label key={key} className="flex items-center justify-between cursor-pointer">
                        <span className="text-sm text-ink-muted capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        <div className="relative">
                          <input
                            type="checkbox"
                            checked={value}
                            onChange={() => setNotifications(prev => ({
                              ...prev,
                              sms: { ...prev.sms, [key]: !value }
                            }))}
                            className="sr-only peer"
                          />
                          <div className="w-10 h-5 bg-line rounded-full peer peer-checked:bg-brand transition-colors" />
                          <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5" />
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-line px-6 py-4">
                <button
                  onClick={() => toast.success('Notification preferences saved!')}
                  className="w-full bg-brand hover:bg-brand-hover text-white font-bold text-sm py-3 rounded-xl transition-colors"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          )}

          {/* API KEYS - Existing */}
          {activeTab === 'api' && (
            <div className="space-y-6">

              {/* API Info Card */}
              <div className="bg-gradient-to-r from-purple-900 to-blue-600 rounded-2xl p-5 text-white">
                <div className="flex items-start gap-3">
                  <ArrowLeftRight size={20} className="shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold">What are API Keys?</p>
                    <p className="text-xs text-white/80 mt-1">
                      API keys allow external applications to interact with your Inqoins account securely.
                      Use them to connect trading bots, portfolio trackers, or build custom integrations.
                    </p>
                  </div>
                </div>
              </div>

              {/* Warning Card */}
              <div className="bg-warning-light border border-warning/30 rounded-2xl p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle size={18} className="text-warning shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-ink">Security Warning</p>
                    <p className="text-xs text-ink-muted mt-1">
                      Never share your API keys publicly or commit them to code repositories.
                      Treat them like passwords. Revoke any suspicious keys immediately.
                    </p>
                  </div>
                </div>
              </div>

              {/* Create API Key Button */}
              {!showCreateForm && (
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="w-full flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover text-white font-bold text-sm py-3 rounded-xl transition-colors"
                >
                  <Plus size={16} />
                  Create New API Key
                </button>
              )}

              {/* Create API Key Form */}
              {showCreateForm && (
                <div className="bg-card border border-line rounded-2xl overflow-hidden">
                  <div className="border-b border-line px-6 py-4">
                    <h2 className="text-lg font-bold text-ink">Create API Key</h2>
                    <p className="text-xs text-ink-muted">Generate a new API key for external access</p>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                        Key Name (for your reference)
                      </label>
                      <input
                        type="text"
                        value={newKeyName}
                        onChange={(e) => setNewKeyName(e.target.value)}
                        placeholder="e.g., My Trading Bot, Portfolio Tracker"
                        className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                        Permissions
                      </label>
                      <div className="space-y-2">
                        {[
                          { id: 'read', label: 'Read-only', description: 'View balances and transaction history' },
                          { id: 'trade', label: 'Trading', description: 'Create and cancel orders' },
                          { id: 'withdraw', label: 'Withdrawal', description: 'Withdraw funds (use with caution)' },
                        ].map((perm) => (
                          <label key={perm.id} className="flex items-center gap-3 p-3 bg-card-alt rounded-xl cursor-pointer">
                            <input
                              type="checkbox"
                              checked={newKeyPermissions.includes(perm.id)}
                              onChange={() => togglePermission(perm.id)}
                              className="w-4 h-4 rounded border-line text-brand focus:ring-brand"
                            />
                            <div>
                              <p className="text-sm font-semibold text-ink">{perm.label}</p>
                              <p className="text-xs text-ink-muted">{perm.description}</p>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="bg-card-alt border border-line rounded-xl p-4">
                      <p className="text-xs text-ink-muted">
                        <strong className="text-ink">IP Whitelist (Optional):</strong> Restrict API access to specific IP addresses for added security.
                      </p>
                      <input
                        type="text"
                        placeholder="e.g., 192.168.1.1, 10.0.0.1"
                        className="w-full bg-card border border-line rounded-lg px-3 py-2 mt-2 text-sm text-ink outline-none focus:border-brand transition-colors"
                      />
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          setShowCreateForm(false)
                          setNewKeyName('')
                          setNewKeyPermissions(['read'])
                        }}
                        className="flex-1 py-2.5 rounded-xl border border-line text-sm font-semibold text-ink-muted hover:border-line-dark transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleCreateAPIKey}
                        className="flex-1 py-2.5 rounded-xl bg-brand hover:bg-brand-hover text-white text-sm font-bold transition-colors"
                      >
                        Generate API Key
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Existing API Keys List */}
              <div className="bg-card border border-line rounded-2xl overflow-hidden">
                <div className="border-b border-line px-6 py-4">
                  <h2 className="text-lg font-bold text-ink">Your API Keys</h2>
                  <p className="text-xs text-ink-muted">Manage existing API keys</p>
                </div>

                <div className="divide-y divide-line">
                  {apiKeys.map((key) => (
                    <div key={key.id} className="p-6">
                      <div className="flex items-start justify-between mb-3 flex-wrap gap-3">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-sm font-bold text-ink">{key.name}</h3>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${key.active ? 'text-up bg-up-light' : 'text-down bg-down-light'}`}>
                              {key.active ? 'Active' : 'Inactive'}
                            </span>
                          </div>
                          <p className="text-xs text-ink-muted mt-1">
                            Created: {key.created} • Last used: {key.lastUsed}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {key.permissions.map((perm) => (
                              <span key={perm} className="text-[10px] font-medium text-brand bg-brand-light px-2 py-0.5 rounded">
                                {perm}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => copyToClipboard(key.key)}
                            className="text-xs text-brand hover:text-brand-hover font-semibold flex items-center gap-1"
                          >
                            <Copy size={12} /> Copy
                          </button>
                          <button
                            onClick={() => revokeAPIKey(key.id)}
                            className="text-xs text-down hover:text-down/80 font-semibold flex items-center gap-1"
                          >
                            <Trash2 size={12} /> Revoke
                          </button>
                        </div>
                      </div>

                      {/* API Key Display (masked) */}
                      <div className="bg-card-alt border border-line rounded-xl p-3">
                        <code className="text-xs text-ink-muted font-mono break-all">
                          {key.key}
                        </code>
                      </div>
                    </div>
                  ))}
                </div>

                {apiKeys.length === 0 && (
                  <div className="text-center py-12">
                    <ArrowLeftRight size={48} className="text-ink-faint mx-auto mb-3" />
                    <p className="text-ink-muted">No API keys created yet</p>
                    <p className="text-xs text-ink-faint mt-1">Create your first API key to connect external applications</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PAYMENT METHODS - Existing */}
          {activeTab === 'payment-methods' && (
            <div className="bg-card border border-line rounded-2xl overflow-hidden">
              <div className="border-b border-line px-6 py-4 flex items-center justify-between flex-wrap gap-3">
                <div>
                  <h2 className="text-lg font-bold text-ink">Payment Methods</h2>
                  <p className="text-xs text-ink-muted">Manage your linked payment methods</p>
                </div>
                <button
                  onClick={addPaymentMethod}
                  className="bg-brand hover:bg-brand-hover text-white font-bold text-sm py-2 px-4 rounded-xl transition-colors"
                >
                  + Add Payment Method
                </button>
              </div>

              <div className="divide-y divide-line">
                {paymentMethods.map((method) => {
                  const Icon = method.icon
                  return (
                    <div key={method.id} className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center">
                          <Icon size={18} className="text-brand" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-bold text-ink">{method.name}</p>
                            {method.isDefault && (
                              <span className="text-[10px] font-bold text-up bg-up-light px-1.5 py-0.5 rounded">Default</span>
                            )}
                          </div>
                          <p className="text-xs text-ink-muted">{method.accountNumber}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {!method.isDefault && (
                          <button
                            onClick={() => setDefaultPaymentMethod(method.id)}
                            className="text-xs text-brand hover:text-brand-hover font-semibold"
                          >
                            Set Default
                          </button>
                        )}
                        <button
                          onClick={() => removePaymentMethod(method.id)}
                          className="text-xs text-down hover:text-down/80 font-semibold"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>

              {paymentMethods.length === 0 && (
                <div className="text-center py-12">
                  <CreditCard size={48} className="text-ink-faint mx-auto mb-3" />
                  <p className="text-ink-muted">No payment methods added</p>
                  <p className="text-xs text-ink-faint mt-1">Add a payment method to start trading</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}