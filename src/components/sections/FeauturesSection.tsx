import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, ArrowLeftRight, Smartphone, Globe, Clock } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const features = [
    {
        icon: Zap,
        title: 'Lightning Fast',
        description: 'Transactions complete in minutes, not days. Your money arrives when you need it.',
    },
    {
        icon: ShieldCheck,
        title: 'Secure & Safe',
        description: 'Bank-level security powered by trusted infrastructure. Your funds are always protected.',
    },
    {
        icon: ArrowLeftRight,
        title: 'Low Fees',
        description: 'Save more on every transaction with transparent and competitive rates.',
    },
    {
        icon: Globe,
        title: 'Built for Africa',
        description: 'Designed for local currencies and payment methods across African countries.',
    },
    {
        icon: Smartphone,
        title: 'Easy Access',
        description: 'Use your account on web or mobile. Send and receive from anywhere.',
    },
    {
        icon: Clock,
        title: 'Always Available',
        description: 'Access support and services anytime, day or night.',
    },
]

export default function FeaturesSection() {
    return (
        <section className="py-[6%] px-[8%] bg-page">
            <div className="grid lg:grid-cols-12 gap-8">

                {/* LEFT SECTION - Image and Text */}
                <motion.div 
                    className="lg:col-span-5 px-6"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false }}
                    transition={{ type: "spring", stiffness: 100, damping: 25 }}
                >
                    <p className='flex color-[#002455] tracking-[0.3rem] uppercase text-[1rem]'>
                        WHY INQOINS?
                        <span className='text-brand text-2xl leading-[.5] pl-3'>&#8594;</span>
                    </p>
                    
                    {/* Phone Image */}
                    <motion.img 
                        src='/phoneimg3.png' 
                        alt="Inqoins App" 
                        className='w-full max-w-[300px] mx-auto my-8'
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
                        Built different.{' '}
                        <span className='bg-gradient-to-r from-purple-900 to-blue-600 bg-clip-text text-transparent'>
                            For Africa.
                        </span>
                    </h3>
                    
                    <p className='text-[.9rem] text-ink-muted pt-6'>
                        Everything you need to trade crypto confidently across 6 African countries.
                    </p>
                </motion.div>

                {/* RIGHT SECTION - Features Grid */}
                <motion.div 
                    className="lg:col-span-7"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: false }}
                    transition={{ duration: 1, type: "tween" }}
                >
                    <div className='grid lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 gap-6'>
                        {features.map((feature, index) => {
                            const Icon = feature.icon
                            return (
                                <motion.div
                                    key={index}
                                    className='bg-card border border-line rounded-xl p-6 cursor-pointer'
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    whileHover={{ scale: 1.03 }}
                                    transition={{ delay: index * 0.1, duration: 0.4 }}
                                >
                                    {/* Icon */}
                                    <div className='w-12 h-12 rounded-xl bg-brand-light flex items-center justify-center mb-4'>
                                        <Icon size={22} className="text-brand" />
                                    </div>
                                    
                                    {/* Title */}
                                    <h4 className='font-[800] text-[1.1rem] py-3 text-ink'>
                                        {feature.title}
                                    </h4>
                                    
                                    {/* Description */}
                                    <p className='text-[.85rem] text-ink-muted leading-relaxed'>
                                        {feature.description}
                                    </p>
                                </motion.div>
                            )
                        })}
                    </div>
                </motion.div>
            </div>

            {/* TRUST BAR - Styled like the testimonial example */}
            <motion.div 
                className='grid lg:grid-cols-12 gap-8 mt-16 pt-8'
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.3 }}
            >
                <div className='lg:col-span-5 px-6'>
                    {/* Empty for alignment with left section */}
                </div>
                
                
            </motion.div>
        </section>
    )
}