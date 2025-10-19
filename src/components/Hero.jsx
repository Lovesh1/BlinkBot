import { motion } from 'framer-motion';
import { Twitter, Sparkles, Zap, TrendingUp } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-yellow-300/30 to-amber-400/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [360, 180, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-amber-300/30 to-yellow-400/30 rounded-full blur-3xl"
        />
      </div>

      <div className="section-container relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          {/* CTA Button */}
          <ScrollReveal direction="down">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(234, 179, 8, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary mb-12 text-xl inline-flex items-center space-x-3 group"
            >
              <Twitter size={24} className="group-hover:rotate-12 transition-transform" />
              <span>Try a tweet</span>
              <Sparkles size={20} className="animate-pulse" />
            </motion.button>
          </ScrollReveal>

          {/* Main Headline */}
          <ScrollReveal delay={0.2}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight">
              <span className="gradient-text block mb-4">Manage wallets,</span>
              <span className="gradient-text block mb-4">send funds,</span>
              <span className="gradient-text block mb-4">swap tokens,</span>
              <span className="gradient-text block">or even snipe launches</span>
            </h1>
          </ScrollReveal>

          {/* Subheadline */}
          <ScrollReveal delay={0.4}>
            <p className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
              — all without leaving your feed.
            </p>
          </ScrollReveal>

          {/* Description */}
          <ScrollReveal delay={0.6}>
            <div className="glass-effect rounded-3xl p-8 md:p-12 max-w-4xl mx-auto">
              <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
                <span className="font-black text-yellow-700">No apps. No extensions.</span>{' '}
                BlinkBot turns your tweets and DMs into powerful crypto actions on{' '}
                <span className="font-black text-yellow-700">Solana</span> and beyond.
              </p>
            </div>
          </ScrollReveal>

          {/* Stats */}
          <ScrollReveal delay={0.8}>
            <div className="grid grid-cols-3 gap-4 md:gap-8 mt-16 max-w-3xl mx-auto">
              {[
                { icon: Zap, label: 'Instant', value: 'Transactions' },
                { icon: TrendingUp, label: 'Zero', value: 'Fees' },
                { icon: Sparkles, label: 'AI', value: 'Powered' }
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05, rotate: 3 }}
                  className="glass-effect rounded-2xl p-6"
                >
                  <stat.icon size={32} className="text-yellow-600 mx-auto mb-3" />
                  <p className="font-black text-2xl md:text-3xl gradient-text">{stat.value}</p>
                  <p className="text-sm md:text-base text-gray-600 font-semibold">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-yellow-500 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 bg-yellow-500 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
}
