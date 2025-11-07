"use client"

import { motion } from "framer-motion"
import { Lock } from "lucide-react"

export default function Privacy() {
  const stats = [
    {
      stat: "0",
      label: "Third-party trackers",
      icon: "🚫",
    },
    {
      stat: "100%",
      label: "On-device processing",
      icon: "🔒",
    },
    {
      stat: "∞",
      label: "Peace of mind",
      icon: "✨",
    },
    {
      stat: "1",
      label: "User. That's you.",
      icon: "👤",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.4, 0.25, 1],
      },
    },
  }

  return (
    <section className="relative py-24 md:py-40 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-violet-500/[0.08] blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-orange-500/[0.06] blur-3xl" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-500/[0.02] to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.4, 0.25, 1] }}
          viewport={{ once: true }}
          className="text-center mb-20 md:mb-28"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8"
          >
            <Lock className="w-4 h-4 text-orange-500" />
            <span className="text-xs md:text-sm text-white/60 tracking-widest uppercase">Our Manifesto</span>
          </motion.div>

          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 md:mb-8 leading-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white/95 to-white/70">
              A Sanctuary
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-300 via-orange-300 to-indigo-300">
              in the Digital Age
            </span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-white/40 leading-relaxed font-light tracking-wide max-w-3xl mx-auto mb-2">
            We believe technology should respect you. Every Mindora device is engineered with one core principle: your
            digital life belongs to you alone.
          </p>
          <p className="text-base sm:text-lg text-white/30 font-light">
            Not to advertisers. Not to data brokers. Not to anyone but you.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6 md:gap-8"
        >
          {stats.map((item, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative p-8 md:p-10 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.03] to-white/[0.01] hover:border-orange-500/30 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500/[0.1] rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="text-5xl md:text-6xl font-bold text-white mb-2 group-hover:text-orange-300 transition-colors duration-500">
                  {item.stat}
                </div>
                <div className="text-base md:text-lg text-white/50 font-light mb-4">{item.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 md:mt-28 p-8 md:p-12 rounded-3xl border border-orange-500/20 bg-gradient-to-br from-orange-500/[0.08] via-white/[0.02] to-white/[0.01]"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Promise</h3>
          <p className="text-base md:text-lg text-white/60 leading-relaxed font-light">
            Your data is yours. Your attention is yours. Your mind is yours. We've built Mindora to honor that autonomy.
            Every feature, every line of code, every architectural decision comes back to one question: Does this
            respect the user?
          </p>
        </motion.div>
      </div>
    </section>
  )
}
