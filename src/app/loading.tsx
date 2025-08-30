'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Loading() {
  const [loadingText, setLoadingText] = useState('Loading')

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingText(prev => {
        if (prev === 'Loading...') return 'Loading'
        return prev + '.'
      })
    }, 500)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        {/* Animated logo/spinner */}
        <motion.div
          className="relative w-20 h-20 mx-auto mb-8"
          animate={{ rotate: 360 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear'
          }}
        >
          <motion.div
            className="w-full h-full border-2 border-accent rounded-full"
            style={{
              background: 'conic-gradient(from 0deg, transparent 0deg, #B0B0B0 360deg)',
              mask: 'radial-gradient(circle at center, transparent 60%, black 61%)'
            }}
          />
        </motion.div>

        {/* Loading text */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-space-grotesk font-bold text-white mb-2"
        >
          {loadingText}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-light-grey text-sm"
        >
          Preparing your premium experience
        </motion.p>

        {/* Progress bar */}
        <motion.div
          className="w-48 h-1 bg-surface rounded-full mx-auto mt-6 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className="h-full bg-accent rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        </motion.div>
      </div>
    </div>
  )
}
