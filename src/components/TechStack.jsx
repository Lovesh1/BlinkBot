import { motion } from 'framer-motion';
import { Brain, Cpu, Shield, Zap } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function TechStack() {
  const technologies = [
    {
      name: "Solana",
      description: "Lightning-fast blockchain with sub-second transactions",
      icon: Zap
    },
    {
      name: "AI-Powered",
      description: "Advanced natural language processing for command understanding",
      icon: Brain
    },
    {
      name: "Secure",
      description: "Bank-grade encryption and multi-signature wallets",
      icon: Shield
    },
    {
      name: "X Integration",
      description: "Seamless integration with Twitter's ecosystem",
      icon: Cpu
    }
  ];

  return (
    <section className="section-container bg-gradient-to-b from-amber-50 to-yellow-50">
      <ScrollReveal>
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6">
            Powered by Cutting-Edge Tech
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto">
            Built on the fastest and most secure technologies
          </p>
        </div>
      </ScrollReveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {technologies.map((tech, index) => (
          <ScrollReveal key={index} direction="up" delay={index * 0.1}>
            <motion.div
              whileHover={{ y: -10, rotate: 3 }}
              className="glass-effect rounded-3xl p-8 text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-shadow"
              >
                <tech.icon size={40} className="text-white" />
              </motion.div>
              <h3 className="text-2xl font-black text-gray-800 mb-3">
                {tech.name}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {tech.description}
              </p>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
