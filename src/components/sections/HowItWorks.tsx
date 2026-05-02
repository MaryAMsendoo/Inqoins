import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, ShieldCheck, ArrowLeftRight, Smartphone, Clock, Wallet } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const steps = [
    {
        title: 'Create Free Account',
        description: 'Sign up with your email or phone number. No hidden fees, no surprises.',
        step: '01',
    },
    {
        title: 'Verify Your Identity',
        description: 'Complete our simple KYC process to unlock full trading limits.',
        step: '02',
    },
    {
        title: 'Add Funds',
        description: 'Deposit via Bank Transfer, Mobile Money, or Card in your local currency.',
        step: '03',
    },
    {
        title: 'Start Trading',
        description: 'Buy, sell, or exchange Bitcoin and USDT instantly at best rates.',
        step: '04',
    },
    {
        title: 'Track Portfolio',
        description: 'Monitor your crypto assets anytime on web or mobile app.',
        step: '05',
    },
    {
        title: 'Withdraw Anytime',
        description: 'Cash out directly to your bank or mobile money account instantly.',
        step: '06',
    },
]

export default function HowItWorks() {
    return (
        <section className="py-[6%] px-[8%] bg-gradient-to-b from-blue-50 to-white">
            <div className="grid lg:grid-cols-12 gap-8">

                {/* RIGHT SECTION - Image (Now on the right) */}
                <motion.div 
                    className="lg:col-span-5 px-6 lg:order-2 "
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false }}
                    transition={{ type: "spring", stiffness: 100, damping: 25 }}
                >
                    <p className='flex color-[#002455] tracking-[0.3rem] uppercase text-[1rem]'>
                        HOW IT WORKS
                        <span className='text-brand text-2xl leading-[.5] pl-3'>&#8594;</span>
                    </p>
                    
                    {/* Phone Image */}
                    <motion.img 
                        src='/phoneimg4.png' 
                        alt="Inqoins App Steps" 
                        className='w-full max-w-[400px] mx-auto my-8'
                        whileInView={{ 
                            rotate: [0, -3, 3, -3, 3, 0],
                        }}
                        viewport={{ once: false }}
                        transition={{
                            repeat: 0.05,
                            duration: 2,
                            ease: "easeInOut",
                        }}
                    />
                    
                    <h3 className='pt-6 text-[1.8rem] font-[800] leading-[1.3] text-ink'>
                        Get started in{' '}
                        <span className='bg-gradient-to-r from-purple-900 to-blue-600 bg-clip-text text-transparent'>
                            minutes
                        </span>
                    </h3>
                    
                    <p className='text-[.9rem] text-ink-muted pt-6'>
                        No complex setup. No technical knowledge required. Start trading crypto today.
                    </p>
                </motion.div>

                {/* LEFT SECTION - Steps Grid (Now on the left) */}
                <motion.div 
                    className="lg:col-span-7 lg:order-1"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: false }}
                    transition={{ duration: 1, type: "tween" }}
                >
                    <div className='grid lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 gap-6'>
                        {steps.map((step, index) => {
                            return (
                                <motion.div
                                    key={index}
                                    className='bg-card border border-line rounded-xl p-6 cursor-pointer relative overflow-hidden group'
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    whileHover={{ scale: 1.03, y: -5 }}
                                    transition={{ delay: index * 0.1, duration: 0.4 }}
                                >
                                    {/* Step Number Background */}
                                    <div className='absolute top-3 right-3 text-6xl font-black text-ink-muted opacity-5 group-hover:opacity-10 transition-opacity'>
                                        {step.step}
                                    </div>
                                    
                                    
                                    {/* Step Label */}
                                    
                                    
                                    {/* Title */}
                                    <h4 className='font-[800] text-[1.1rem] py-2 text-ink'>
                                        {step.title}
                                    </h4>
                                    
                                    {/* Description */}
                                    <p className='text-[.85rem] text-ink-muted leading-relaxed'>
                                        {step.description}
                                    </p>
                                </motion.div>
                            )
                        })}
                    </div>
                </motion.div>
            </div>

            {/* CTA Banner at bottom */}
            <motion.div 
                className='mt-16 text-center'
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.3 }}
                style={{
            backgroundImage: `url(/card4.jpg)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
            >
                <div className='rounded-2xl p-8 text-white'>
                    <h3 className='text-2xl font-bold mb-3'>
                        Ready to start your crypto journey?
                    </h3>
                    <p className='text-white/80 mb-6 max-w-md mx-auto'>
                        Join 50,000+ African traders already using Inqoins
                    </p>
                    <NavLink
                        to="/signup"
                        className="inline-flex items-center gap-2 bg-white text-brand hover:bg-gray-100 font-bold text-sm px-8 py-3 rounded-xl transition-all duration-200"
                    >
                        Create Free Account
                        <ArrowLeftRight size={16} />
                    </NavLink>
                </div>
            </motion.div>
        </section>
    )
}