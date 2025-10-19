import { motion } from 'framer-motion';
import { TrendingUp, Users, Coins, Briefcase } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function UseCases() {
  const useCases = [
    {
      icon: TrendingUp,
      title: "For Traders",
      description: "Execute trades, snipe new launches, and manage your portfolio without switching platforms",
      features: ["Lightning-fast execution", "Real-time price alerts", "Portfolio tracking"]
    },
    {
      icon: Users,
      title: "For Creators",
      description: "Accept payments, receive tips, and manage earnings directly from your followers",
      features: ["One-click tipping", "Payment requests", "Earnings dashboard"]
    },
    {
      icon: Coins,
      title: "For Investors",
      description: "Monitor markets, execute swaps, and rebalance portfolios with simple commands",
      features: ["Market analysis", "Auto-rebalancing", "Multi-chain support"]
    },
    {
      icon: Briefcase,
      title: "For Businesses",
      description: "Accept crypto payments, manage payroll, and track expenses seamlessly",
      features: ["Invoice management", "Batch payments", "Expense tracking"]
    }
  ];

  return (
    <section id="use-cases" className="section-container bg-gradient-to-b from-yellow-50 to-amber-50">
      <ScrollReveal>
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6">
            Built For Everyone
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto">
            Whether you're trading, creating, or building — BlinkBot has you covered
          </p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {useCases.map((useCase, index) => (
          <ScrollReveal key={index} direction={index % 2 === 0 ? 'up' : 'down'} delay={index * 0.1}>
            <motion.div
              whileHover={{ y: -10, scale: 1.02 }}
              className="feature-card group"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-20 h-20 rounded-3xl bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center shadow-xl mb-6 group-hover:shadow-2xl transition-shadow"
              >
                <useCase.icon size={40} className="text-white" />
              </motion.div>
              <h3 className="text-3xl font-black text-gray-800 mb-4">
                {useCase.title}
              </h3>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                {useCase.description}
              </p>
              <ul className="space-y-3">
                {useCase.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500"></div>
                    <span className="text-gray-700 font-semibold">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
