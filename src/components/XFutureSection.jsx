import { motion } from 'framer-motion';
import { Wallet, DollarSign, TrendingUp, Gift, ShoppingCart, CreditCard, Check } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function XFutureSection() {
  const features = [
    {
      icon: Wallet,
      title: "X will basically become your bank account",
      description: "Store, manage, and access your funds directly through X"
    },
    {
      icon: DollarSign,
      title: "Completely replaces services like Venmo",
      description: "Send money to anyone instantly without leaving the platform"
    },
    {
      icon: TrendingUp,
      title: "Store your money and earn interest",
      description: "Your crypto works for you with automated yield generation"
    },
    {
      icon: Gift,
      title: "Tip other creators",
      description: "Support your favorite content creators with one-click tipping"
    },
    {
      icon: ShoppingCart,
      title: "Buy products from vendors/creators",
      description: "Shop directly from posts and complete purchases instantly"
    },
    {
      icon: CreditCard,
      title: "Use X Payments in physical stores",
      description: "Pay anywhere that accepts crypto payments"
    }
  ];

  return (
    <section id="features" className="section-container bg-gradient-to-b from-yellow-50 to-amber-50">
      <ScrollReveal>
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6">
            Everything we just learned about
          </h2>
          <h3 className="text-4xl md:text-5xl font-black text-yellow-700">
            the insane future of X:
          </h3>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <ScrollReveal key={index} direction={index % 2 === 0 ? 'left' : 'right'} delay={index * 0.1}>
            <motion.div
              whileHover={{ scale: 1.03, x: 5 }}
              className="feature-card group cursor-pointer"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-shadow"
                  >
                    <feature.icon size={32} className="text-white" />
                  </motion.div>
                </div>
                <div className="flex-1">
                  <div className="flex items-start space-x-2 mb-3">
                    <Check size={24} className="text-yellow-600 flex-shrink-0 mt-1" />
                    <h4 className="text-xl font-bold text-gray-800 leading-tight">
                      {feature.title}
                    </h4>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={0.8}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="mt-20 text-center glass-effect rounded-3xl p-12 max-w-4xl mx-auto shadow-2xl"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Any way you use money,
          </h3>
          <p className="text-4xl md:text-5xl font-black gradient-text mb-8">
            you'll be able to do it with X
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary text-lg"
          >
            Get Started Now
          </motion.button>
        </motion.div>
      </ScrollReveal>
    </section>
  );
}
