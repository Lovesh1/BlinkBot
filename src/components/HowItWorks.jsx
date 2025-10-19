import { motion } from 'framer-motion';
import { MessageSquare, Wallet, Repeat2, Zap } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: MessageSquare,
      title: "Tweet Your Command",
      description: "Simply mention @BlinkBot in your tweet or send a DM with what you want to do"
    },
    {
      number: "02",
      icon: Wallet,
      title: "AI Understands & Verifies",
      description: "Our AI-powered bot instantly understands your command and verifies the transaction"
    },
    {
      number: "03",
      icon: Repeat2,
      title: "Execute on Solana",
      description: "The action is executed instantly on the Solana blockchain with lightning-fast speeds"
    },
    {
      number: "04",
      icon: Zap,
      title: "Confirmation in Seconds",
      description: "Get instant confirmation and transaction details right in your timeline"
    }
  ];

  return (
    <section id="how-it-works" className="section-container bg-gradient-to-b from-amber-50 to-yellow-50">
      <ScrollReveal>
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6">
            How It Works
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto">
            Four simple steps to manage your crypto without leaving X
          </p>
        </div>
      </ScrollReveal>

      <div className="max-w-6xl mx-auto">
        {steps.map((step, index) => (
          <ScrollReveal key={index} direction={index % 2 === 0 ? 'left' : 'right'} delay={index * 0.2}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="mb-12 last:mb-0"
            >
              <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}>
                {/* Step Number & Icon */}
                <div className="w-full md:w-1/2 flex justify-center">
                  <motion.div
                    whileHover={{ rotate: 5, scale: 1.05 }}
                    className="relative"
                  >
                    <div className="w-48 h-48 rounded-3xl bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-600 flex flex-col items-center justify-center shadow-2xl">
                      <span className="text-6xl font-black text-white/30 mb-2">{step.number}</span>
                      <step.icon size={64} className="text-white" />
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`hidden md:block absolute top-1/2 ${index % 2 === 0 ? 'left-full' : 'right-full'} w-24 h-1 bg-gradient-to-r from-yellow-400 to-amber-500`} />
                    )}
                  </motion.div>
                </div>

                {/* Step Content */}
                <div className="w-full md:w-1/2">
                  <div className="glass-effect rounded-3xl p-8">
                    <h3 className="text-3xl font-black text-gray-800 mb-4">
                      {step.title}
                    </h3>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
