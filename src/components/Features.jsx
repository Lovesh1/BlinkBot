import { motion } from 'framer-motion';
import { CheckCircle2, TrendingUp, DollarSign, ShoppingBag, Gift, CreditCard } from 'lucide-react';
import ScrollAnimation from './ScrollAnimation';

export default function Features() {
  const features = [
    {
      icon: CreditCard,
      text: "X will basically become your bank account"
    },
    {
      icon: DollarSign,
      text: "Completely replaces services like Venmo"
    },
    {
      icon: TrendingUp,
      text: "Store your money and earn interest"
    },
    {
      icon: Gift,
      text: "Tip other creators"
    },
    {
      icon: ShoppingBag,
      text: "Buy products from vendors/creators"
    },
    {
      icon: CreditCard,
      text: "Use X Payments in physical stores"
    }
  ];

  return (
    <div id="features" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <ScrollAnimation>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold gradient-text mb-6">
              Everything we just learned about
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-yellow-700">
              the insane future of X:
            </h3>
          </div>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <ScrollAnimation key={index} direction={index % 2 === 0 ? 'up' : 'down'}>
              <motion.div
                whileHover={{ scale: 1.02, x: 10 }}
                className="glass-effect rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all flex items-start space-x-4 group"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <feature.icon size={24} className="text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-start space-x-2">
                    <CheckCircle2 size={20} className="text-yellow-600 flex-shrink-0 mt-1" />
                    <p className="text-lg font-semibold text-gray-700 leading-relaxed">
                      {feature.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation>
          <motion.div 
            className="mt-16 text-center glass-effect rounded-3xl p-10 shadow-xl"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Any way you use money,
            </h3>
            <p className="text-3xl font-extrabold gradient-text">
              you'll be able to do it with X
            </p>
          </motion.div>
        </ScrollAnimation>
      </div>
    </div>
  );
}
