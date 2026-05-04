// pages/dashboard/Verification.tsx
import { useState } from 'react'
import {
  ShieldCheck,
  CheckCircle,
  AlertCircle,
  Clock,
  Upload,
  X,
  FileText,
  User,
  MapPin,
  Camera,
  ChevronRight,
  IdCard,
} from 'lucide-react'
import { userProfile } from '@/data/mock'

type KycLevel = 'level1' | 'level2' | 'level3'
type KycStatus = 'pending' | 'verified' | 'rejected' | 'not_started'

interface KycStep {
  level: KycLevel
  name: string
  description: string
  requirements: string[]
  status: KycStatus
  icon: React.ReactNode
  rejectionReason?: string
}

export default function VerificationPage() {
  const [selectedLevel, setSelectedLevel] = useState<KycLevel | null>(null)
  const [uploading, setUploading] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  
  // KYC steps state - now mutable
  const [kycSteps, setKycSteps] = useState<KycStep[]>([
    {
      level: 'level1',
      name: 'Basic Information',
      description: 'Verify your identity with basic personal details',
      requirements: ['Full name', 'Email address', 'Phone number', 'Date of birth'],
      status: 'not_started',
      icon: <User size={20} />,
    },
    {
      level: 'level2',
      name: 'ID Verification',
      description: 'Upload a valid government-issued ID',
      requirements: ['Passport', 'Driver\'s license', 'National ID card', 'Voter\'s card'],
      status: 'not_started',
      icon: <IdCard size={20} />,
    },
    {
      level: 'level3',
      name: 'Address Verification',
      description: 'Confirm your residential address',
      requirements: ['Utility bill (not older than 3 months)', 'Bank statement', 'Tenancy agreement'],
      status: 'not_started',
      icon: <MapPin size={20} />,
    },
  ])

  // Form states
  const [formData, setFormData] = useState({
    firstName: userProfile.name.split(' ')[0] || '',
    lastName: userProfile.name.split(' ')[1] || '',
    email: userProfile.email,
    phone: '+234 123 456 7890',
    dateOfBirth: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: userProfile.country,
  })
  
  const [idDocuments, setIdDocuments] = useState({
    idType: '',
    idNumber: '',
    frontImage: null as string | null,
    backImage: null as string | null,
  })
  
  const [proofOfAddress, setProofOfAddress] = useState<File | null>(null)

  const getStatusBadge = (status: KycStatus) => {
    switch (status) {
      case 'verified':
        return { icon: <CheckCircle size={14} />, label: 'Verified', className: 'text-up bg-up-light' }
      case 'pending':
        return { icon: <Clock size={14} />, label: 'Pending Review', className: 'text-warning bg-warning-light' }
      case 'rejected':
        return { icon: <AlertCircle size={14} />, label: 'Rejected', className: 'text-down bg-down-light' }
      default:
        return { icon: <AlertCircle size={14} />, label: 'Not Started', className: 'text-ink-muted bg-card-alt' }
    }
  }

  // Update step status
  const updateStepStatus = (level: KycLevel, status: KycStatus) => {
    setKycSteps(prev => prev.map(step => 
      step.level === level ? { ...step, status } : step
    ))
  }

  // Check if level is locked
  const isLevelLocked = (level: KycLevel) => {
    const index = kycSteps.findIndex(step => step.level === level)
    if (index === 0) return false
    return kycSteps[index - 1].status !== 'verified'
  }

  // Handle Basic Info Submission
  const handleBasicInfoSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setUploading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Update status to pending (or verified if auto-approve)
    updateStepStatus('level1', 'verified')
    setSubmitSuccess(true)
    setUploading(false)
    
    // Show success message
    setTimeout(() => setSubmitSuccess(false), 3000)
    
    // Reset selected level after success
    setTimeout(() => setSelectedLevel(null), 2000)
  }

  // Handle ID Verification Submission
  const handleIdSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setUploading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Update status to pending (waiting for admin review)
    updateStepStatus('level2', 'pending')
    setSubmitSuccess(true)
    setUploading(false)
    
    // Reset form
    setIdDocuments({ idType: '', idNumber: '', frontImage: null, backImage: null })
    
    setTimeout(() => setSubmitSuccess(false), 3000)
    setTimeout(() => setSelectedLevel(null), 2000)
  }

  // Handle Address Verification Submission
  const handleAddressSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setUploading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Update status to pending
    updateStepStatus('level3', 'pending')
    setSubmitSuccess(true)
    setUploading(false)
    
    setProofOfAddress(null)
    setTimeout(() => setSubmitSuccess(false), 3000)
    setTimeout(() => setSelectedLevel(null), 2000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFileUpload = (file: File, type: 'front' | 'back') => {
    const reader = new FileReader()
    reader.onloadend = () => {
      if (type === 'front') {
        setIdDocuments(prev => ({ ...prev, frontImage: reader.result as string }))
      } else {
        setIdDocuments(prev => ({ ...prev, backImage: reader.result as string }))
      }
      setUploading(false)
    }
    reader.readAsDataURL(file)
  }

  const handleProofUpload = (file: File) => {
    const reader = new FileReader()
    reader.onloadend = () => {
      setProofOfAddress(reader.result as any)
      setUploading(false)
    }
    reader.readAsDataURL(file)
  }

  const removeImage = (type: 'front' | 'back') => {
    if (type === 'front') {
      setIdDocuments(prev => ({ ...prev, frontImage: null }))
    } else {
      setIdDocuments(prev => ({ ...prev, backImage: null }))
    }
  }

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="font-display text-xl sm:text-2xl font-black text-ink">Verification (KYC)</h1>
        <p className="text-sm text-ink-muted mt-1">
          Verify your identity to unlock higher limits and features
        </p>
      </div>

      {/* Success Toast */}
      {submitSuccess && (
        <div className="fixed top-4 right-4 z-50 bg-up text-white rounded-xl px-4 py-3 flex items-center gap-2 shadow-lg animate-slide-in">
          <CheckCircle size={16} />
          <span className="text-sm font-medium">Submitted successfully!</span>
        </div>
      )}

      {/* Kyc Benefits Banner */}
      <div className="bg-gradient-to-r from-purple-900 to-blue-600 rounded-2xl p-4 sm:p-5 mb-6 text-white">
        <div className="flex items-start gap-3">
          <ShieldCheck size={20} className="shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold">Why complete verification?</p>
            <p className="text-xs text-white/80 mt-1">
              Verified users get higher transaction limits, faster withdrawals, and access to all features
            </p>
          </div>
        </div>
      </div>

      {/* KYC Progress Steps */}
      <div className="bg-card border border-line rounded-2xl p-4 sm:p-6 mb-6">
        <h3 className="text-sm font-bold text-ink mb-4">Verification Progress</h3>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0">
          {kycSteps.map((step, index) => {
            const status = getStatusBadge(step.status)
            const isCompleted = step.status === 'verified'
            const isCurrent = step.status === 'pending'
            const isLocked = isLevelLocked(step.level)
            
            return (
              <div key={step.level} className="flex-1 relative">
                <div className="flex items-center gap-3 sm:gap-2">
                  {/* Step Circle */}
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center shrink-0
                    ${isCompleted ? 'bg-up text-white' : 
                      isCurrent ? 'bg-warning text-white' : 
                      isLocked ? 'bg-card-alt text-ink-faint' : 'bg-brand text-white'}
                  `}>
                    {isCompleted ? <CheckCircle size={16} /> : index + 1}
                  </div>
                  
                  {/* Step Info */}
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-ink">{step.name}</p>
                    <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full ${status.className}`}>
                      {status.icon}
                      {status.label}
                    </span>
                  </div>                  
                </div>
                
                {/* Connecting line (desktop) */}
                {index < kycSteps.length - 1 && (
                  <div className={`hidden sm:block absolute top-4 left-8 right-0 h-px 
                    ${isCompleted ? 'bg-up' : 'bg-line'}`}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Main Content - Active Level Form */}
      <div className="bg-card border border-line rounded-2xl overflow-hidden">
        {/* Level 1: Basic Information */}
        {selectedLevel === 'level1' && (
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center">
                  <User size={20} className="text-brand" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-ink">Basic Information</h2>
                  <p className="text-xs text-ink-muted">Verify your identity with basic personal details</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedLevel(null)}
                className="text-xs text-brand hover:underline"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleBasicInfoSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                    Country
                  </label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                    required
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
                  Residential Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                  placeholder="Street address"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                    State/Province
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                    required
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={uploading}
                className="w-full bg-brand hover:bg-brand-hover disabled:opacity-50 text-white font-bold text-sm py-3.5 rounded-xl transition-colors mt-4"
              >
                {uploading ? 'Submitting...' : 'Submit Basic Information'}
              </button>
            </form>
          </div>
        )}

        {/* Level 2: ID Verification */}
        {selectedLevel === 'level2' && (
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center">
                  <IdCard size={20} className="text-brand" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-ink">ID Verification</h2>
                  <p className="text-xs text-ink-muted">Upload a valid government-issued ID</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedLevel(null)}
                className="text-xs text-brand hover:underline"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleIdSubmit} className="space-y-5">
              {/* ID Type */}
              <div>
                <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                  ID Type
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { value: 'passport', label: 'Passport', icon: <FileText size={16} /> },
                    { value: 'drivers_license', label: "Driver's License", icon: <IdCard size={16} /> },
                    { value: 'national_id', label: 'National ID', icon: <IdCard size={16} /> },
                    { value: 'voters_card', label: "Voter's Card", icon: <FileText size={16} /> },
                  ].map((type) => (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setIdDocuments(prev => ({ ...prev, idType: type.value }))}
                      className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all
                        ${idDocuments.idType === type.value
                          ? 'border-brand bg-brand-light text-brand'
                          : 'border-line bg-card text-ink-muted hover:border-brand'
                        }`}
                    >
                      {type.icon}
                      <span className="text-[11px] font-semibold">{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* ID Number */}
              <div>
                <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                  ID Number
                </label>
                <input
                  type="text"
                  value={idDocuments.idNumber}
                  onChange={(e) => setIdDocuments(prev => ({ ...prev, idNumber: e.target.value }))}
                  className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                  placeholder="Enter your ID number"
                  required
                />
              </div>

              {/* Front Image Upload */}
              <div>
                <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                  Front Side / Photo Page
                </label>
                {idDocuments.frontImage ? (
                  <div className="relative">
                    <img 
                      src={idDocuments.frontImage} 
                      alt="Front of ID" 
                      className="w-full rounded-xl border border-line max-h-48 object-contain bg-card-alt"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage('front')}
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-down text-white flex items-center justify-center"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-line rounded-xl cursor-pointer hover:border-brand transition-colors bg-card-alt">
                    <div className="flex flex-col items-center gap-2">
                      <Camera size={20} className="text-ink-muted" />
                      <p className="text-xs text-ink-muted">Click to upload</p>
                      <p className="text-[10px] text-ink-faint">JPG, PNG or PDF (max 5MB)</p>
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={(e) => {
                        if (e.target.files?.[0]) {
                          setUploading(true)
                          handleFileUpload(e.target.files[0], 'front')
                        }
                      }}
                      required={!idDocuments.frontImage}
                    />
                  </label>
                )}
              </div>

              {/* Back Image Upload */}
              {idDocuments.idType !== 'passport' && idDocuments.idType !== '' && (
                <div>
                  <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                    Back Side
                  </label>
                  {idDocuments.backImage ? (
                    <div className="relative">
                      <img 
                        src={idDocuments.backImage} 
                        alt="Back of ID" 
                        className="w-full rounded-xl border border-line max-h-48 object-contain bg-card-alt"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage('back')}
                        className="absolute top-2 right-2 w-6 h-6 rounded-full bg-down text-white flex items-center justify-center"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-line rounded-xl cursor-pointer hover:border-brand transition-colors bg-card-alt">
                      <div className="flex flex-col items-center gap-2">
                        <Camera size={20} className="text-ink-muted" />
                        <p className="text-xs text-ink-muted">Click to upload back side</p>
                      </div>
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files?.[0]) {
                            setUploading(true)
                            handleFileUpload(e.target.files[0], 'back')
                          }
                        }}
                      />
                    </label>
                  )}
                </div>
              )}

              <button 
                type="submit"
                disabled={!idDocuments.idType || !idDocuments.idNumber || !idDocuments.frontImage || uploading}
                className="w-full bg-brand hover:bg-brand-hover disabled:opacity-50 text-white font-bold text-sm py-3.5 rounded-xl transition-colors mt-4"
              >
                {uploading ? 'Uploading...' : 'Submit ID Verification'}
              </button>
            </form>
          </div>
        )}

        {/* Level 3: Address Verification */}
        {selectedLevel === 'level3' && (
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center">
                  <MapPin size={20} className="text-brand" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-ink">Address Verification</h2>
                  <p className="text-xs text-ink-muted">Confirm your residential address</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedLevel(null)}
                className="text-xs text-brand hover:underline"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleAddressSubmit} className="space-y-5">
              <div className="bg-card-alt border border-line rounded-xl p-4">
                <p className="text-sm font-semibold text-ink mb-2">Accepted Documents</p>
                <ul className="space-y-1.5">
                  {[
                    'Utility bill (electricity, water, or gas) - not older than 3 months',
                    'Bank account statement - not older than 3 months',
                    'Tenancy agreement',
                    'Government-issued letter',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-ink-muted">
                      <CheckCircle size={12} className="text-up shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                  Proof of Address Document
                </label>
                {proofOfAddress ? (
                  <div className="relative">
                    <img 
                      src={`${proofOfAddress}`} 
                      alt="Proof of Address" 
                      className="w-full rounded-xl border border-line max-h-48 object-contain bg-card-alt"
                    />
                    <button
                      type="button"
                      onClick={() => setProofOfAddress(null)}
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-down text-white flex items-center justify-center"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-line rounded-xl cursor-pointer hover:border-brand transition-colors bg-card-alt">
                    <div className="flex flex-col items-center gap-2">
                      <Upload size={20} className="text-ink-muted" />
                      <p className="text-xs text-ink-muted">Upload proof of address</p>
                      <p className="text-[10px] text-ink-faint">PDF, JPG, or PNG (max 5MB)</p>
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*,.pdf"
                      onChange={(e) => {
                        if (e.target.files?.[0]) {
                          setUploading(true)
                          handleProofUpload(e.target.files[0])
                        }
                      }}
                      required={!proofOfAddress}
                    />
                  </label>
                )}
              </div>

              <button 
                type="submit"
                disabled={!proofOfAddress || uploading}
                className="w-full bg-brand hover:bg-brand-hover disabled:opacity-50 text-white font-bold text-sm py-3.5 rounded-xl transition-colors mt-4"
              >
                {uploading ? 'Uploading...' : 'Submit Address Verification'}
              </button>
            </form>
          </div>
        )}

        {/* Level Selector Cards (when no level selected) */}
        {!selectedLevel && (
          <div className="divide-y divide-line">
            {kycSteps.map((step, index) => {
              const status = getStatusBadge(step.status)
              const isCompleted = step.status === 'verified'
              const isPending = step.status === 'pending'
              const isLocked = isLevelLocked(step.level)
              
              return (
                <div
                  key={step.level}
                  onClick={() => {
                    if (!isLocked && !isCompleted && !isPending) {
                      setSelectedLevel(step.level)
                    }
                  }}
                  className={`p-4 sm:p-6 flex items-center justify-between transition-colors
                    ${!isLocked && !isCompleted && !isPending ? 'hover:bg-card-alt cursor-pointer' : 'opacity-60 cursor-not-allowed'}`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center
                      ${isCompleted ? 'bg-up-light text-up' : 
                        isPending ? 'bg-warning-light text-warning' :
                        isLocked ? 'bg-card-alt text-ink-faint' : 'bg-brand-light text-brand'}`}
                    >
                      {step.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-ink">{step.name}</h3>
                        {isCompleted && <CheckCircle size={14} className="text-up" />}
                      </div>
                      <p className="text-xs text-ink-muted mt-0.5">{step.description}</p>
                      {isPending && (
                        <p className="text-xs text-warning mt-1">Under review - we'll notify you once completed</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${status.className}`}>
                      {status.icon}
                      {status.label}
                    </span>
                    {!isCompleted && !isLocked && !isPending && <ChevronRight size={16} className="text-ink-faint" />}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Verification Limits Info */}
      <div className="mt-6 bg-card border border-line rounded-2xl p-4 sm:p-5">
        <h3 className="text-sm font-bold text-ink mb-3">Verification Limits</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className={`text-center p-3 rounded-xl transition-all
            ${kycSteps[0].status === 'verified' ? 'bg-up-light border border-up/20' : 'bg-card-alt'}`}
          >
            <p className="text-xs text-ink-muted">Level 1 (Basic)</p>
            <p className="text-sm font-bold text-ink">₦500,000</p>
            <p className="text-[10px] text-ink-faint">Daily trading limit</p>
            {kycSteps[0].status === 'verified' && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-up mt-1">
                <CheckCircle size={10} /> Verified
              </span>
            )}
          </div>
          <div className={`text-center p-3 rounded-xl transition-all
            ${kycSteps[1].status === 'verified' ? 'bg-up-light border border-up/20' : 
              kycSteps[1].status === 'pending' ? 'bg-warning-light border border-warning/20' : 'bg-card-alt'}`}
          >
            <p className="text-xs text-ink-muted">Level 2 (ID Verified)</p>
            <p className="text-sm font-bold text-ink">₦5,000,000</p>
            <p className="text-[10px] text-ink-faint">Daily trading limit</p>
            {kycSteps[1].status === 'verified' && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-up mt-1">
                <CheckCircle size={10} /> Verified
              </span>
            )}
            {kycSteps[1].status === 'pending' && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-warning mt-1">
                <Clock size={10} /> Pending
              </span>
            )}
          </div>
          <div className={`text-center p-3 rounded-xl transition-all
            ${kycSteps[2].status === 'verified' ? 'bg-up-light border border-up/20' : 
              kycSteps[2].status === 'pending' ? 'bg-warning-light border border-warning/20' : 'bg-card-alt'}`}
          >
            <p className="text-xs text-ink-muted">Level 3 (Address Verified)</p>
            <p className="text-sm font-bold text-ink">₦20,000,000</p>
            <p className="text-[10px] text-ink-faint">Unlimited withdrawals</p>
            {kycSteps[2].status === 'verified' && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-up mt-1">
                <CheckCircle size={10} /> Verified
              </span>
            )}
            {kycSteps[2].status === 'pending' && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-warning mt-1">
                <Clock size={10} /> Pending
              </span>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}