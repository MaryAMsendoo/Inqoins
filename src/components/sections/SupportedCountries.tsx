import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, CheckCircle, Globe, ChevronRight, Shield, Users, DollarSign } from 'lucide-react'
import { NavLink } from 'react-router-dom'

// Custom Apple Icon
const AppleIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
)

// Custom Google Play Icon
const GooglePlayIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3.18 23.76c.3.17.64.24.99.2L14.29 12 10.65 8.36 3.18 23.76zm17.1-12.39a1.57 1.57 0 0 0 0-2.74l-2.83-1.63-3.37 3.37 3.37 3.37 2.83-1.37zM3.54.29a1.57 1.57 0 0 0-.36 1.08v21.26c0 .4.13.76.36 1.04l.06.06L13.72 12v-.24L3.6.23l-.06.06zm7.11 11.95L3.54 23.63c.05.04.1.07.16.1L14.06 12.8l-3.41-2.56z" />
    </svg>
)

const countries = [
    { name: 'Nigeria', flagCode: 'ng', currency: 'NGN', currencyName: 'Nigerian Naira', code: 'NG', isActive: true },
    { name: 'Ghana', flagCode: 'gh', currency: 'GHS', currencyName: 'Ghana Cedi', code: 'GH', isActive: true },
    { name: 'Botswana', flagCode: 'bw', currency: 'BWP', currencyName: 'Botswana Pula', code: 'BW', isActive: true },
    { name: 'Togo', flagCode: 'tg', currency: 'XOF', currencyName: 'West African CFA', code: 'TG', isActive: true },
    { name: 'Benin', flagCode: 'bj', currency: 'XOF', currencyName: 'West African CFA', code: 'BJ', isActive: true },
    { name: 'Sierra Leone', flagCode: 'sl', currency: 'SLL', currencyName: 'Sierra Leonean Leone', code: 'SL', isActive: true },
]

const stats = [
    { value: '6', label: 'Countries', icon: Globe },
    { value: '50K+', label: 'Active Users', icon: Users },
    { value: '$2M+', label: 'Daily Volume', icon: DollarSign },
]

export default function SupportedCountries() {
    return (
        <section className="py-24 bg-page">
            <div className="max-w-6xl mx-auto px-6">

                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="text-brand font-semibold tracking-wider uppercase text-sm mb-3">
                        Our Coverage
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">
                        Available across{' '}
                        <span className="bg-gradient-to-r from-purple-900 to-blue-600 bg-clip-text text-transparent">
                            Africa
                        </span>
                    </h2>
                    <p className="text-ink-muted max-w-2xl mx-auto">
                        Trade Bitcoin and USDT in your local currency with zero hidden fees
                    </p>
                </motion.div>

                {/* Stats Row */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    {stats.map((stat, index) => {
                        const Icon = stat.icon
                        return (
                            <div key={stat.label} className="bg-card border border-line rounded-2xl p-6 text-center">
                                <div className="w-12 h-12 rounded-xl bg-brand-light flex items-center justify-center mx-auto mb-4">
                                    <Icon size={24} className="text-brand" />
                                </div>
                                <p className="text-3xl font-bold text-ink">{stat.value}</p>
                                <p className="text-sm text-ink-muted mt-1">{stat.label}</p>
                            </div>
                        )
                    })}
                </motion.div>

                {/* Countries Grid */}
                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Active Countries */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h3 className="text-lg font-bold text-ink mb-4 flex items-center gap-2">
                            Active Countries
                        </h3>
                        <div className="space-y-3">
                            {countries.map((country, index) => (
                                <motion.div
                                    key={country.code}
                                    className="bg-card border border-line rounded-xl p-4 hover:shadow-md transition-all duration-300"
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05, duration: 0.3 }}
                                    whileHover={{ x: 4 }}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <img
                                                src={`https://flagcdn.com/w80/${country.flagCode}.png`}
                                                alt={country.name}
                                                className="w-10 h-8 rounded object-cover border border-line"
                                            />
                                            <div>
                                                <p className="font-semibold text-ink">{country.name}</p>
                                                <p className="text-xs text-ink-muted">{country.currency} · {country.currencyName}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <ChevronRight size={16} className="text-ink-muted" />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Side - Image & Info */}
                    <motion.div
                        className="flex flex-col justify-between"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        {/* Image Card */}
                        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 text-center mb-6">
                            <motion.img
                                src='/coins.png'
                                alt="Inqoins App"
                                className='w-64 mx-auto mb-6'
                                whileInView={{ y: [0, -5, 0] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            />
                            <h3 className="text-xl font-bold text-ink mb-2">
                                Trade on the go
                            </h3>
                            <p className="text-sm text-ink-muted mb-6">
                                Available on web, iOS, and Android
                            </p>

                            {/* App Store & Google Play Buttons - Arranged Side by Side */}
                            <div className="flex items-center justify-center gap-4">
                                {/* App Store Button */}
                                <NavLink
                                    to="#"
                                    className="no-underline flex items-center gap-2 bg-ink text-card text-xs font-semibold px-5 py-3 rounded-xl hover:opacity-90 transition-opacity"
                                >
                                    <AppleIcon />
                                    <div className="flex flex-col leading-tight text-left">
                                        <span className="text-[10px] opacity-70">Download on the</span>
                                        <span className="text-sm font-bold">App Store</span>
                                    </div>
                                </NavLink>

                                {/* Google Play Button */}
                                <NavLink
                                    to="#"
                                    className="no-underline flex items-center gap-2 bg-ink text-card text-xs font-semibold px-5 py-3 rounded-xl hover:opacity-90 transition-opacity"
                                >
                                    <GooglePlayIcon />
                                    <div className="flex flex-col leading-tight text-left">
                                        <span className="text-[10px] opacity-70">Get it on</span>
                                        <span className="text-sm font-bold">Google Play</span>
                                    </div>
                                </NavLink>
                            </div>
                        </div>

                        {/* Info Box */}
                        <div className="bg-card border border-line rounded-2xl p-6">
                            <div className="flex items-start gap-3">
                                <Globe size={20} className="text-ink mt-0.5" />
                                <div>
                                    <p className="font-semibold text-ink mb-1">Expanding soon to:</p>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        <span className="text-xs text-ink-muted bg-card-alt px-3 py-1 rounded-full">Kenya</span>
                                        <span className="text-xs text-ink-muted bg-card-alt px-3 py-1 rounded-full">South Africa</span>
                                        <span className="text-xs text-ink-muted bg-card-alt px-3 py-1 rounded-full">Uganda</span>
                                        <span className="text-xs text-ink-muted bg-card-alt px-3 py-1 rounded-full">Tanzania</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    )
}