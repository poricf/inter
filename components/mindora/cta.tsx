"use client"

import type React from "react"

import { motion } from "framer-motion"
import { Mail, ArrowRight } from "lucide-react"
import { useState } from "react"

export default function CTA() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      console.log("Early access request from:", email)
      setSubmitted(true)
      setTimeout(() => {
        setEmail("")
        setSubmitted(false)
      }, 2000)
    }
  }

  return (
    <section className="relative min-h-screen md:min-h-[650px] py-24 md:py-32 px-4 md:px-6 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          animate={{ y: [0, 40, 0] }}
          transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY }}
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-orange-500/[0.12] blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -40, 0] }}
          transition={{ duration: 14, repeat: Number.POSITIVE_INFINITY }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-indigo-500/[0.12] blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 50, 0] }}
          transition={{ duration: 16, repeat: Number.POSITIVE_INFINITY }}
          className="absolute top-1/2 left-1/3 w-72 h-72 rounded-full bg-violet-500/[0.08] blur-3xl"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.01] to-orange-500/[0.02]" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.4, 0.25, 1] }}
          viewport={{ once: true }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-xs md:text-sm text-white/60 tracking-widest uppercase">Limited Beta</span>
          </motion.div>

          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 md:mb-8 leading-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white/95 to-white/70">
              Join the
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-300 via-white/90 to-indigo-300">
              Calm Revolution
            </span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-base sm:text-lg md:text-xl text-white/40 mb-12 md:mb-16 leading-relaxed font-light tracking-wide max-w-2xl mx-auto"
        >
          Be the first to experience technology that respects your time, protects your privacy, and enhances your focus.
          Limited slots available for our beta program.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-8 md:mb-12"
        >
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-3 md:gap-4 max-w-xl mx-auto">
            <div className="relative flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-5 md:px-6 py-3 md:py-4 rounded-full border border-white/[0.1] bg-white/[0.03] text-white placeholder-white/30 focus:outline-none focus:border-orange-500/50 focus:bg-white/[0.05] transition-all duration-300 text-base md:text-lg"
                required
              />
              <Mail className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 pointer-events-none" />
            </div>
            {submitted ? (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                disabled
                className="px-6 md:px-8 py-3 md:py-4 rounded-full bg-green-500/10 border border-green-500/30 text-green-300 font-semibold transition-all duration-300 text-base md:text-lg flex items-center justify-center gap-2"
              >
                ✓ Confirmed!
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-6 md:px-10 py-3 md:py-4 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold transition-all duration-300 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 text-base md:text-lg flex items-center justify-center gap-2 group"
              >
                Get Access
                <motion.div animate={{ x: [0, 4, 0] }} transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}>
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                </motion.div>
              </motion.button>
            )}
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-xs md:text-sm text-white/30 font-light"
        >
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-500/50" />
            Available Q2 2025
          </span>
          <span className="hidden md:block">•</span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-500/50" />
            Ships globally
          </span>
          <span className="hidden md:block">•</span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-500/50" />
            Beta slots limited
          </span>
        </motion.div>
      </div>
    </section>
  )
}
