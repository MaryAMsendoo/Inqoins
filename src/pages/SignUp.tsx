// pages/Signup.tsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import { NavLink, useNavigate } from 'react-router-dom'
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, Phone } from 'lucide-react'
import Button from '@/components/ui/button'
import Input from '@/components/ui/Input'
import { toast } from '@/lib/toast'

export default function Signup() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    agreeTerms: false
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.agreeTerms) {
      toast.error('Please agree to the terms and conditions')
      return
    }

    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      toast.success('Account created successfully! Welcome to Inqoins.')
      navigate('/dashboard')
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-page flex items-center justify-center py-12 px-6">
      <div className="max-w-md w-full">
        
        {/* Logo */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <NavLink to="/">
            <img src="/logo-dark.jpeg" alt="Inqoins" className="h-10 mx-auto" />
          </NavLink>
        </motion.div>

        {/* Signup Card */}
        <motion.div 
          className="bg-card border border-line rounded-2xl p-8 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-ink">Create an account</h1>
            <p className="text-sm text-ink-muted mt-1">
              Start trading Bitcoin and USDT in minutes
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <Input
              label="Full name"
              name="fullName"
              type="text"
              placeholder="Mary Msen"
              value={formData.fullName}
              onChange={handleChange}
              leftIcon={<User size={16} />}
              required
            />

            {/* Email */}
            <Input
              label="Email address"
              name="email"
              type="email"
              placeholder="hello@inqoins.com"
              value={formData.email}
              onChange={handleChange}
              leftIcon={<Mail size={16} />}
              required
            />

            {/* Phone Number */}
            <Input
              label="Phone number"
              name="phone"
              type="tel"
              placeholder="+234 123 456 7890"
              value={formData.phone}
              onChange={handleChange}
              leftIcon={<Phone size={16} />}
              hint="We'll send verification code to this number"
              required
            />

            {/* Password */}
            <Input
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a strong password"
              value={formData.password}
              onChange={handleChange}
              leftIcon={<Lock size={16} />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="focus:outline-none"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
              required
            />

            {/* Terms Agreement */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
                className="mt-0.5 w-4 h-4 rounded border-line text-brand focus:ring-brand focus:ring-offset-0"
              />
              <span className="text-sm text-ink-muted">
                I agree to the{' '}
                <NavLink to="/terms" className="text-brand hover:underline">
                  Terms of Service
                </NavLink>
                {' '}and{' '}
                <NavLink to="/privacy" className="text-brand hover:underline">
                  Privacy Policy
                </NavLink>
              </span>
            </label>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={loading}
              disabled={!formData.fullName || !formData.email || !formData.phone || !formData.password}
            >
              Create free account
              <ArrowRight size={16} />
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-line"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-card text-ink-muted">or</span>
            </div>
          </div>

          {/* Login Link */}
          <p className="text-center text-sm text-ink-muted">
            Already have an account?{' '}
            <NavLink to="/login" className="text-brand font-semibold hover:underline">
              Sign in
            </NavLink>
          </p>
        </motion.div>

        
      </div>
    </div>
  )
}