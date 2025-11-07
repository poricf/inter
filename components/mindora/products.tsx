"use client"

import type React from "react"

import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useState } from "react"
import { Mail, X } from "lucide-react"

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null)
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const products = [
    {
      name: "Mindora Phone",
      description: "Intelligent hardware meets conscious software. A phone designed for presence, not distraction.",
      fullDescription:
        "The Mindora Phone combines edge AI processing with a distraction-free OS. Every feature is optimized for your focus and privacy. No notifications by default. No attention-seeking animations. Just a tool that works for you.",
      specs: [
        "Edge AI processing on-device",
        "Privacy-first operating system",
        "Distraction-free interface",
        "Extended battery for mindful use",
      ],
      features: ["Edge AI processing", "Privacy-first design", "Distraction-free OS"],
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-yCPG3MhJbq2BVsh4gQKqUoHZdNM2m5.png",
      alt: "Mindora Phone with orange accent stripe",
      price: "$1,299",
    },
    {
      name: "Mindora Tablet",
      description: "Focus-optimized screen technology paired with on-device AI for creative work without tracking.",
      fullDescription:
        "The Mindora Tablet is built for creative professionals and focused work. Its adaptive refresh rate and eye-care display technology reduce fatigue during long sessions, while on-device AI assists without surveillance.",
      specs: [
        "90Hz adaptive refresh rate",
        "Privacy AI assistant",
        "Extended focus mode",
        "Eye-care display technology",
      ],
      features: ["90Hz adaptive refresh", "Privacy AI assistant", "Extended focus mode"],
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-n6KURRqYuLKOmzPPrmmsyIfKrnPlWi.png",
      alt: "Mindora Tablet in neutral setting",
      price: "$1,899",
    },
    {
      name: "Mindora Laptop",
      description: "Where deep work happens. A computer that protects your ideas and respects your time.",
      fullDescription:
        "The Mindora Laptop is engineered for deep, uninterrupted work. Secure processing architecture ensures your ideas never leave your machine. A calm interface minimizes context-switching and maximizes flow.",
      specs: [
        "Secure processing architecture",
        "No background tracking",
        "Calm interface design",
        "Silent operation mode",
      ],
      features: ["Secure processing", "No background tracking", "Calm interface design"],
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wCicIipmQCw6Dx4chRnHClXwyygJEg.png",
      alt: "Mindora Laptop with glowing shield logo",
      price: "$2,499",
    },
  ]

  const handleSubmit = (e: React.FormEvent, productName: string) => {
    e.preventDefault()
    if (email) {
      console.log(`Order request for ${productName} from ${email}`)
      setSubmitted(true)
      setTimeout(() => {
        setEmail("")
        setSubmitted(false)
        setSelectedProduct(null)
      }, 2000)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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
        <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-orange-500/[0.08] blur-3xl" />
        <div className="absolute bottom-32 right-1/3 w-72 h-72 rounded-full bg-indigo-500/[0.08] blur-3xl" />
        <div className="absolute top-1/2 right-10 w-80 h-80 rounded-full bg-violet-500/[0.06] blur-3xl" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/[0.02] to-orange-500/[0.02]" />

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
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-xs md:text-sm text-white/60 tracking-widest uppercase">Premium Devices</span>
          </motion.div>

          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 md:mb-8 leading-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white/95 to-white/70">
              Technology
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-300 via-white/90 to-indigo-300">
              With Intent
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/40 max-w-3xl mx-auto leading-relaxed font-light tracking-wide">
            Every device is engineered around a single principle: technology should enhance your life, not diminish it.
            Privacy by design. Focus by default.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 md:gap-8"
        >
          {products.map((product, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              onClick={() => setSelectedProduct(i)}
              className="group relative flex flex-col cursor-pointer"
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4 }}
                className="relative mb-6 h-72 md:h-80 rounded-3xl overflow-hidden border border-white/[0.08] bg-gradient-to-br from-white/[0.03] to-white/[0.01] group-hover:border-orange-500/30 transition-all duration-500"
              >
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  priority={i === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 rounded-3xl shadow-2xl shadow-orange-500/0 group-hover:shadow-orange-500/[0.15] transition-all duration-500" />
              </motion.div>

              <motion.div className="relative px-6 py-8 md:p-8 rounded-3xl border border-white/[0.08] group-hover:border-white/[0.2] transition-all duration-500 flex-1 flex flex-col bg-gradient-to-br from-white/[0.02] to-white/[0.01] group-hover:from-white/[0.05] group-hover:to-white/[0.02]">
                <h3 className="text-2xl md:text-2xl font-semibold mb-3 text-white group-hover:text-orange-200 transition-colors duration-500">
                  {product.name}
                </h3>
                <p className="text-base md:text-base text-white/50 mb-8 leading-relaxed flex-1 font-light">
                  {product.description}
                </p>

                <div className="space-y-3 mb-6 border-t border-white/[0.05] pt-6">
                  {product.features.map((feature, j) => (
                    <motion.div
                      key={j}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: j * 0.1 }}
                      className="flex items-start gap-3 text-sm text-white/40"
                    >
                      <span className="text-orange-500 font-bold mt-1 text-lg leading-none">✦</span>
                      <span className="leading-relaxed">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/[0.05]">
                  <span className="text-lg font-semibold text-white">{product.price}</span>
                  <motion.button
                    whileHover={{ x: 4 }}
                    onClick={() => setSelectedProduct(i)}
                    className="text-sm text-orange-400 group-hover:text-orange-300 transition-colors duration-300 font-medium flex items-center gap-2"
                  >
                    View Details →
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProduct !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-gradient-to-br from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a] rounded-3xl border border-white/[0.08] overflow-hidden"
            >
              {/* Modal background effects */}
              <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-orange-500/[0.1] blur-3xl -z-10" />

              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 z-10 p-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] transition-all duration-300 border border-white/[0.05]"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              <div className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8 md:gap-12 auto-rows-max">
                  {/* Image section */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="relative min-h-[400px] md:min-h-[500px] rounded-2xl overflow-hidden border border-white/[0.08] flex items-center justify-center bg-black/20"
                  >
                    <Image
                      src={products[selectedProduct].image || "/placeholder.svg"}
                      alt={products[selectedProduct].alt}
                      width={400}
                      height={500}
                      className="object-contain w-full h-full"
                      priority
                    />
                  </motion.div>

                  {/* Content section */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col justify-between"
                  >
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        {products[selectedProduct].name}
                      </h2>

                      <p className="text-lg text-white/60 mb-8 leading-relaxed font-light">
                        {products[selectedProduct].fullDescription}
                      </p>

                      <div className="mb-8">
                        <h3 className="text-sm uppercase tracking-widest text-white/40 mb-4 font-medium">
                          Key Specifications
                        </h3>
                        <div className="space-y-3">
                          {products[selectedProduct].specs.map((spec, i) => (
                            <div key={i} className="flex items-start gap-3 text-white/70">
                              <span className="text-orange-500 mt-1">•</span>
                              <span>{spec}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="text-3xl font-bold text-white mb-8">{products[selectedProduct].price}</div>
                    </div>

                    {/* Email signup form */}
                    <motion.form
                      onSubmit={(e) => handleSubmit(e, products[selectedProduct].name)}
                      className="space-y-4"
                    >
                      <div className="relative">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="your@email.com"
                          className="w-full px-4 py-3 rounded-xl border border-white/[0.1] bg-white/[0.03] text-white placeholder-white/30 focus:outline-none focus:border-orange-500/50 focus:bg-white/[0.05] transition-all duration-300"
                          required
                        />
                        <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      </div>

                      {submitted ? (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="w-full py-3 rounded-xl bg-green-500/10 border border-green-500/30 text-green-300 text-center font-medium"
                        >
                          ✓ Order request sent! Check your email.
                        </motion.div>
                      ) : (
                        <motion.button
                          whileHover={{ scale: 1.02, y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold transition-all duration-300 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40"
                        >
                          Order Now
                        </motion.button>
                      )}
                    </motion.form>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
