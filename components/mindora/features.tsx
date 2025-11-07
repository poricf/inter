"use client"

import { motion } from "framer-motion"
import { Shield, Brain, Zap } from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Shield,
      title: "On-Device Privacy",
      description:
        "All processing happens locally. Your data never leaves your hands. No cloud, no servers, no compromise.",
    },
    {
      icon: Brain,
      title: "Edge AI",
      description:
        "Intelligent assistance that understands context without surveillance. AI built for calm, not chaos.",
    },
    {
      icon: Zap,
      title: "Zero Friction",
      description:
        "Optimized performance from the first moment. Speed without compromise. Efficiency without compromise.",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.4, 0.25, 1],
      },
    },
  }

  return (
    <section className="relative py-24 md:py-40 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-32 right-1/4 w-80 h-80 rounded-full bg-indigo-500/[0.08] blur-3xl" />
        <div className="absolute bottom-20 left-1/3 w-72 h-72 rounded-full bg-orange-500/[0.06] blur-3xl" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-violet-500/[0.02] via-transparent to-indigo-500/[0.02]" />

      <div className="relative z-10 max-w-7xl mx-auto">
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-xs md:text-sm text-white/60 tracking-widest uppercase">Core Technology</span>
          </motion.div>

          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 md:mb-8 leading-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white/95 to-white/70">
              Built Different
            </span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-white/40 max-w-3xl mx-auto leading-relaxed font-light tracking-wide">
            Our approach to technology challenges every convention. We've reimagined what's possible when you prioritize
            the user, not the platform.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 md:gap-10"
        >
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div key={i} variants={itemVariants} className="group relative">
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col h-full p-8 md:p-10 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.03] to-white/[0.01] group-hover:border-white/[0.15] group-hover:from-white/[0.05] group-hover:to-white/[0.02] transition-all duration-500"
                >
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="mb-8 p-4 rounded-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] border border-white/[0.08] group-hover:from-white/[0.12] group-hover:to-white/[0.06] transition-all duration-500 w-fit"
                  >
                    <Icon className="w-7 h-7 text-orange-400 group-hover:text-orange-300 transition-colors duration-500" />
                  </motion.div>

                  <h3 className="text-xl md:text-2xl font-semibold mb-4 text-white group-hover:text-orange-200 transition-colors duration-500">
                    {feature.title}
                  </h3>

                  <p className="text-base md:text-base text-white/50 leading-relaxed font-light flex-1">
                    {feature.description}
                  </p>

                  <motion.div
                    className="mt-8 pt-6 border-t border-white/[0.08] group-hover:border-orange-500/20 transition-colors duration-500"
                    whileHover={{ x: 4 }}
                  >
                    <span className="text-sm text-orange-400 font-medium flex items-center gap-2">Learn more →</span>
                  </motion.div>
                </motion.div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
