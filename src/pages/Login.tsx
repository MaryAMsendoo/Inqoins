// pages/Login.tsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import { NavLink, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, ArrowRight, Phone } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { toast } from '@/lib/toast'

export default function Login() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email')
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
    rememberMe: false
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
    
    const identifier = loginMethod === 'email' ? formData.email : formData.phone
    if (!identifier || !formData.password) {
      toast.error(`Please enter your ${loginMethod === 'email' ? 'email' : 'phone number'} and password`)
      return
    }

    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      toast.success('Welcome back! Redirecting to dashboard...')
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

        {/* Login Card */}
        <motion.div 
          className="bg-card border border-line rounded-2xl p-8 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-ink">Welcome back</h1>
            <p className="text-sm text-ink-muted mt-1">
              Sign in to your Inqoins account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email or Phone */}
            {loginMethod === 'email' ? (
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
            ) : (
              <Input
                label="Phone number"
                name="phone"
                type="tel"
                placeholder="+234 123 456 7890"
                value={formData.phone}
                onChange={handleChange}
                leftIcon={<Phone size={16} />}
                required
              />
            )}

            {/* Password */}
            <Input
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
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

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-line text-brand focus:ring-brand focus:ring-offset-0"
                />
                <span className="text-sm text-ink-muted">Remember me</span>
              </label>
              
              <NavLink 
                to="/forgot-password" 
                className="text-sm text-brand hover:underline"
              >
                Forgot password?
              </NavLink>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={loading}
            >
              Sign in
              <ArrowRight size={16} />
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-line"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-card text-ink-muted">New to Inqoins?</span>
            </div>
          </div>

          {/* Signup Link */}
          <Button
            variant="outline"
            size="lg"
            fullWidth
            onClick={() => navigate('/signup')}
          >
            Create new account
          </Button>
        </motion.div>

       
      </div>
    </div>
  )
}