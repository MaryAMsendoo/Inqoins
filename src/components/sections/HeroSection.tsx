import { ArrowRight, ShieldCheck, TrendingUp, Users, Smartphone, Banknote, CreditCard, Zap } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

// const stats = [
//     { value: '$2M+', label: 'Daily Volume', icon: TrendingUp },
//     { value: '50K+', label: 'Active Users', icon: Users },
//     { value: '6', label: 'Countries', icon: ShieldCheck },
// ]

export default function HeroSection() {
    return (
        <section className="relative bg-page overflow-hidden">

            {/* Subtle background grid pattern using SVG */}
            <div className="absolute inset-0 opacity-40">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2E8F0" strokeWidth="0.5" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            {/* Blue glow top left */}
            <motion.div
                className="absolute -top-40 -left-40 rounded-full opacity-10"
                style={{ width: '500px', height: '500px', background: '#2563EB', filter: 'blur(120px)' }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 0.1, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            />
            {/* Purple glow top right */}
            <motion.div
                className="absolute -top-20 -right-20 rounded-full opacity-10"
                style={{ width: '400px', height: '400px', background: '#6366F1', filter: 'blur(100px)' }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 0.1, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
            />
            <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-0">

                {/* Main content grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:items-baseline items-center">

                    {/* LEFT — Copy */}
                    <motion.div 
                        className="flex flex-col gap-7"
                        initial={{ opacity: 0, x: -60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        {/* Headline */}
                        <motion.div 
                            className="flex flex-col gap-3"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <h1 className="font-display text-6xl font-black text-ink leading-[1.1] tracking-tight">
                                The Smartest Way
                                <br />
                                to Trade Crypto
                                <br />
                                <span className="bg-gradient-to-r from-purple-900 to-blue-600 bg-clip-text text-transparent">
                                    in Africa
                                </span>
                            </h1>
                            <motion.p 
                                className="text-lg text-ink-muted leading-relaxed max-w-lg"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            >
                                Buy, sell, and exchange Bitcoin and USDT instantly with your
                                local currency. Zero complexity, maximum security.
                            </motion.p>
                        </motion.div>

                        {/* Payment Methods */}
                        <motion.div 
                            className="flex flex-col gap-3"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                        >
                            <p className="text-xs font-semibold text-ink-faint uppercase tracking-wider">
                                Accepted Payment Methods
                            </p>
                            <div className="flex items-center gap-4 flex-wrap">
                                <motion.div 
                                    className="flex items-center gap-2 bg-card border border-line rounded-lg px-3 py-2"
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    transition={{ type: "spring", stiffness: 400 }}
                                >
                                    <Banknote size={16} className="text-brand" />
                                    <span className="text-xs font-medium">Bank Transfer</span>
                                </motion.div>
                                <motion.div 
                                    className="flex items-center gap-2 bg-card border border-line rounded-lg px-3 py-2"
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    transition={{ type: "spring", stiffness: 400 }}
                                >
                                    <Smartphone size={16} className="text-brand" />
                                    <span className="text-xs font-medium">Mobile Money</span>
                                </motion.div>
                                <motion.div 
                                    className="flex items-center gap-2 bg-card border border-line rounded-lg px-3 py-2"
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    transition={{ type: "spring", stiffness: 400 }}
                                >
                                    <CreditCard size={16} className="text-brand" />
                                    <span className="text-xs font-medium">Card Payment</span>
                                </motion.div>
                            </div>
                        </motion.div>

                        {/* CTA row */}
                        <motion.div 
                            className="flex items-center gap-4 flex-wrap"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                        >
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ type: "spring", stiffness: 400 }}
                            >
                                <NavLink
                                    to="/signup"
                                    className="no-underline inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-white font-bold text-sm px-7 py-4 rounded-xl transition-colors duration-200"
                                >
                                    Create Free Account
                                    <ArrowRight size={16} />
                                </NavLink>
                            </motion.div>
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ type: "spring", stiffness: 400 }}
                            >
                                <NavLink
                                    to="#trade"
                                    className="no-underline inline-flex items-center gap-2 bg-card border border-line hover:border-line-dark text-ink font-semibold text-sm px-7 py-4 rounded-xl transition-colors duration-200"
                                >
                                    See Live Rates
                                </NavLink>
                            </motion.div>
                        </motion.div>

                        {/* Stats row */}
                        <motion.div 
                            className="grid grid-cols-3 gap-4 pt-2"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                        >
                            {/* {stats.map(({ value, label, icon: Icon }, index) => (
                                <motion.div 
                                    key={label} 
                                    className="flex flex-col gap-1"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: 0.7 + (index * 0.1) }}
                                >
                                    <div className="flex items-center gap-1.5">
                                        <Icon size={14} className="text-brand" />
                                        <span className="font-display text-2xl font-black text-ink">{value}</span>
                                    </div>
                                    <span className="text-xs text-ink-muted">{label}</span>
                                </motion.div>
                            ))} */}
                        </motion.div>

                    </motion.div>

                    {/* RIGHT — UI Card Stack */}
                    <motion.div 
                        className="relative flex flex-col gap-4 pb-0"
                        initial={{ opacity: 0, x: 60, rotateY: 15 }}
                        animate={{ opacity: 1, x: 0, rotateY: 0 }}
                        transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
                        style={{ perspective: "1000px" }}
                    >
                        {/* Main trade card */}
                        <motion.div 
                            className="bg-card border border-line rounded-2xl shadow-sm overflow-hidden"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                        >
                            {/* Card top bar */}
                            <div className="flex items-center justify-between px-5 py-4 border-b border-line">
                                <div>
                                    <p className="text-sm font-bold text-ink">Quick Exchange</p>
                                    <p className="text-xs text-ink-muted">Best rates, instant delivery</p>
                                </div>
                               
                            </div>

                            {/* Tab row */}
                            <div className="flex border-b border-line">
                                {['Buy', 'Sell', 'Swap'].map((tab, i) => (
                                    <motion.button
                                        key={tab}
                                        className={`flex-1 py-3 text-sm font-semibold border-none cursor-pointer transition-colors
                                        ${i === 0
                                                ? 'text-brand bg-brand-light border-b-2 border-brand'
                                                : 'text-ink-faint bg-card hover:text-ink'
                                            }`}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        {tab}
                                    </motion.button>
                                ))}
                            </div>

                            <div className="p-5 flex flex-col gap-4">

                                {/* You pay */}
                                <motion.div 
                                    className="flex flex-col gap-2"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.4, delay: 0.6 }}
                                >
                                    <label className="text-xs font-semibold text-ink-faint uppercase tracking-wider">
                                        You Pay
                                    </label>
                                    <motion.div 
                                        className="flex items-center justify-between bg-card-alt border border-line rounded-xl px-4 py-3.5 hover:border-line-dark transition-colors"
                                        whileHover={{ scale: 1.01 }}
                                    >
                                        <div>
                                            <p className="font-display text-2xl font-black text-ink">50,000</p>
                                            <p className="text-xs text-ink-faint">Nigerian Naira</p>
                                        </div>
                                        <div className="flex items-center gap-2 bg-card border border-line rounded-xl px-3 py-2">
                                            <img
                                                src="https://flagcdn.com/w20/ng.png"
                                                alt="NGN"
                                                className="w-5 h-4 rounded object-cover"
                                            />
                                            <span className="text-sm font-bold text-ink">NGN</span>
                                        </div>
                                    </motion.div>
                                </motion.div>

                                {/* Swap icon */}
                                <motion.div 
                                    className="flex items-center gap-3"
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.4, delay: 0.7, type: "spring" }}
                                >
                                    <div className="flex-1 h-px bg-line" />
                                    <motion.div 
                                        className="w-8 h-8 rounded-full border border-line bg-card flex items-center justify-center cursor-pointer hover:border-brand transition-colors"
                                        whileHover={{ rotate: 180, scale: 1.1 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <ArrowRight size={14} className="text-ink-muted" />
                                    </motion.div>
                                    <div className="flex-1 h-px bg-line" />
                                </motion.div>

                                {/* You get */}
                                <motion.div 
                                    className="flex flex-col gap-2"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.4, delay: 0.8 }}
                                >
                                    <label className="text-xs font-semibold text-ink-faint uppercase tracking-wider">
                                        You Get
                                    </label>
                                    <div className="flex items-center justify-between bg-card-alt border border-line rounded-xl px-4 py-3.5">
                                        <div>
                                            <p className="font-display text-2xl font-black text-ink">0.000298</p>
                                            <p className="text-xs text-ink-faint">Bitcoin</p>
                                        </div>
                                        <div className="flex items-center gap-2 bg-card border border-line rounded-xl px-3 py-2">
                                            <img
                                                src="https://assets.coingecko.com/coins/images/1/small/bitcoin.png"
                                                alt="BTC"
                                                className="w-5 h-5 rounded-full"
                                            />
                                            <span className="text-sm font-bold text-ink">BTC</span>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Rate info */}
                                <motion.div 
                                    className="flex items-center justify-between bg-card-alt rounded-xl px-4 py-3"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.4, delay: 0.9 }}
                                >
                                    <span className="text-xs text-ink-muted">Exchange Rate</span>
                                    <span className="text-xs font-bold text-ink">1 BTC = ₦167,453,200</span>
                                </motion.div>

                                {/* CTA */}
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    transition={{ type: "spring", stiffness: 400 }}
                                >
                                    <NavLink
                                        to="/signup"
                                        className="no-underline block w-full text-center text-sm font-bold text-white bg-brand hover:bg-brand-hover py-4 rounded-xl transition-colors duration-200"
                                    >
                                        Get Started — It's Free
                                    </NavLink>
                                </motion.div>
                            </div>
                        </motion.div>

                    </motion.div>
                </div>
            </div>
        </section>
    )
}