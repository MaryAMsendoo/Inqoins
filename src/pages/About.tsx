// pages/About.tsx
import { motion } from 'framer-motion'
import { Shield, Users, Globe, CheckCircle, ArrowRight } from 'lucide-react'
import { NavLink } from 'react-router-dom'

export default function About() {
  return (
    <div className="min-h-screen bg-page">
      
      {/* Hero - Simple and clean */}
      <section className="py-24 border-b border-line">
        <div className="max-w-4xl mx-auto px-6 text-center">
           <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4">
              About{' '}
              <span className="bg-gradient-to-r from-purple-900 to-blue-600 bg-clip-text text-transparent">
                Inqoins
              </span>
            </h1>
          <p className="text-lg text-ink-muted max-w-2xl mx-auto">
            We're building the infrastructure for cryptocurrency trading across Africa, 
            secure, accessible, and built for local needs.
          </p>
        </div>
      </section>

      {/* The Problem We Solve */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <p className="text-sm font-semibold text-brand mb-2">The Challenge</p>
              <h2 className="text-2xl md:text-3xl font-bold text-ink mb-4">
                Crypto trading in Africa shouldn't be complicated
              </h2>
              <p className="text-ink-muted leading-relaxed mb-4">
                For too long, Africans have faced high fees, limited payment options, 
                and platforms that don't understand local needs.
              </p>
              <p className="text-ink-muted leading-relaxed">
                Inqoins was built to change that, starting with local currencies, 
                mobile money, and 24/7 support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do - Simple cards */}
      <section className="py-20 bg-card border-y border-line">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-ink mb-2">
              What we offer
            </h2>
            <p className="text-ink-muted">Built for the African market</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Local currencies',
                description: 'Trade in NGN, GHS, BWP, XOF, and SLL.'
              },
              {
                title: 'Multiple payment methods',
                description: 'Bank transfer, mobile money, and card payments available.'
              },
              {
                title: 'Zero hidden fees',
                description: 'What you see is what you pay. Complete transparency.'
              }
            ].map((item, i) => (
              <div key={i} className="border border-line rounded-xl p-6 bg-page">
                <h3 className="font-semibold text-ink mb-2">{item.title}</h3>
                <p className="text-sm text-ink-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section - Trust focused */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-semibold text-brand mb-2">Security</p>
              <h2 className="text-2xl md:text-3xl font-bold text-ink mb-4">
                Your funds are protected
              </h2>
              <p className="text-ink-muted leading-relaxed mb-4">
                We partner with BitGo, the global leader in institutional cryptocurrency custody.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-ink-muted">
                  <CheckCircle size={14} className="text-up" />
                  Multi-signature wallet technology
                </li>
                <li className="flex items-center gap-2 text-sm text-ink-muted">
                  <CheckCircle size={14} className="text-up" />
                  95% of funds stored in cold wallets
                </li>
                <li className="flex items-center gap-2 text-sm text-ink-muted">
                  <CheckCircle size={14} className="text-up" />
                  $250M+ insurance coverage
                </li>
              </ul>
              <NavLink to="/security" className="text-brand text-sm font-medium hover:underline inline-flex items-center gap-1">
                Learn more <ArrowRight size={14} />
              </NavLink>
            </div>
            <div className="bg-card border border-line rounded-xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
                  <Shield size={24} className="text-ink" />
                </div>
                <div>
                  <p className="text-sm text-ink-muted">Custody partner</p>
                  <p className="text-xl font-bold text-ink">BitGo</p>
                </div>
              </div>
              <p className="text-sm text-ink-muted">
                Institutional-grade security infrastructure trusted by exchanges worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Numbers */}
      <section className="py-20 bg-card border-y border-line">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-2xl font-bold text-ink">50K+</p>
              <p className="text-xs text-ink-muted">Users</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-ink">6</p>
              <p className="text-xs text-ink-muted">Countries</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-ink">24/7</p>
              <p className="text-xs text-ink-muted">Support</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-ink">0%</p>
              <p className="text-xs text-ink-muted">Hidden fees</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team/Leadership - Optional but adds credibility */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-ink mb-2">Leadership</h2>
            <p className="text-ink-muted">Experienced team behind Inqoins</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Loren ipsum',
                role: 'CEO & Co-founder',
                bio: '15+ years in fintech across Africa'
              },
              {
                name: 'Loren ipsum',
                role: 'CTO',
                bio: 'Former security engineer at BitGo'
              },
              {
                name: 'Loren ipsum',
                role: 'Head of Operations',
                bio: 'Ex-Binance Africa regional lead'
              }
            ].map((person, i) => (
              <div key={i} className="text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 mx-auto mb-4"></div>
                <h3 className="font-semibold text-ink">{person.name}</h3>
                <p className="text-sm text-brand mb-1">{person.role}</p>
                <p className="text-xs text-ink-muted">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-line">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-xl md:text-2xl font-bold text-ink mb-3">
            Start trading today
          </h2>
          <p className="text-ink-muted mb-6">
            Join thousands of Africans already using Inqoins
          </p>
          <div className="flex items-center justify-center gap-4">
            <NavLink to="/signup">
              <button className="bg-brand cursor-pointer text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-brand-hover transition-colors">
                Create free account
              </button>
            </NavLink>
            <NavLink to="/contact">
              <button className="border cursor-pointer border-line bg-card text-ink px-6 py-2.5 rounded-lg text-sm font-semibold hover:border-line-dark transition-colors">
                Contact sales
              </button>
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  )
}