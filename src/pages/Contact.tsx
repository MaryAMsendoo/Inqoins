// pages/Contact.tsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Clock, Send, ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { toast } from '@/lib/toast'
import { NavLink } from 'react-router-dom'

export default function Contact() {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    setTimeout(() => {
      setLoading(false)
      toast.success('Message sent. We\'ll respond within 24 hours.')
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-page">
      
      {/* Header - Simple */}
      <section className="py-20 border-b border-line">
        <div className="max-w-4xl mx-auto px-6 text-center">
         <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4">
              Cont
              <span className="bg-gradient-to-r from-purple-900 to-blue-600 bg-clip-text text-transparent">
                act us
              </span>
            </h1>
          <p className="text-lg text-ink-muted max-w-2xl mx-auto">
            Have questions? Our team is ready to help.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            
            {/* Left - Contact Methods */}
            <div>
              <h2 className="text-xl font-semibold text-ink mb-6">Get in touch</h2>
              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-light flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-brand" />
                  </div>
                  <div>
                    <p className="text-sm text-ink-muted mb-1">Email</p>
                    <a href="mailto:support@inqoins.com" className="text-ink font-medium hover:text-brand transition-colors">
                      support@inqoins.com
                    </a>
                    <p className="text-xs text-ink-muted mt-1">For general inquiries and support</p>
                  </div>
                </div>

                {/* Business Inquiries */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-light flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-brand" />
                  </div>
                  <div>
                    <p className="text-sm text-ink-muted mb-1">Business inquiries</p>
                    <a href="mailto:partners@inqoins.com" className="text-ink font-medium hover:text-brand transition-colors">
                      partners@inqoins.com
                    </a>
                    <p className="text-xs text-ink-muted mt-1">For partnerships and enterprise</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-light flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-brand" />
                  </div>
                  <div>
                    <p className="text-sm text-ink-muted mb-1">Phone</p>
                    <a href="tel:+2341234567890" className="text-ink font-medium hover:text-brand transition-colors">
                      +234 123 456 7890
                    </a>
                    <p className="text-xs text-ink-muted mt-1">Monday - Friday, 9am - 6pm WAT</p>
                  </div>
                </div>

                {/* Support Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-light flex items-center justify-center flex-shrink-0">
                    <Clock size={18} className="text-brand" />
                  </div>
                  <div>
                    <p className="text-sm text-ink-muted mb-1">Support hours</p>
                    <p className="text-ink font-medium">24/7 live chat support</p>
                    <p className="text-xs text-ink-muted mt-1">Email responses within 24 hours</p>
                  </div>
                </div>
              </div>

              {/* Office Info */}
              <div className="mt-8 pt-6 border-t border-line">
                <p className="text-sm text-ink-muted mb-1">Office</p>
                <p className="text-ink text-sm">
                  Lorem Ipsum, consectetur quibusdam<br />
                  Remote support available worldwide
                </p>
              </div>
            </div>

            {/* Right - Contact Form */}
            <div>
              <h2 className="text-xl font-semibold text-ink mb-6">Send a message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label="Full name"
                  name="name"
                  placeholder="Mary Msen"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Email address"
                  name="email"
                  type="email"
                  placeholder="hello@inqoins.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Subject"
                  name="subject"
                  placeholder="How can we help?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-ink">Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Please provide as much detail as possible..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-card border border-line rounded-lg px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint outline-none transition-all focus:border-brand focus:ring-2 focus:ring-brand-light resize-none"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  loading={loading}
                >
                  Send message
                  <Send size={16} />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Redirect */}
      <section className="py-16 border-t border-line">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <p className="text-ink-muted mb-2">Looking for quick answers?</p>
          <NavLink to="/faq" className="text-brand font-medium hover:underline inline-flex items-center gap-1">
            Visit our FAQ page
            <ArrowRight size={14} />
          </NavLink>
        </div>
      </section>
    </div>
  )
}