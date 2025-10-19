import { motion } from 'framer-motion';
import { Twitter, ArrowRight, Sparkles } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function FinalCTA() {
  return (
    <section className="section-container">
      <ScrollReveal>
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-600 p-1 shadow-2xl"
        >
          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-[2.8rem] p-12 md:p-20 text-center">
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{ duration: 20, repeat: Infinity }}
              className="absolute top-10 right-10 text-yellow-400/20"
            >
              <Sparkles size={100} />
            </motion.div>
            
            <motion.div
              animate={{
                rotate: [360, 0],
                scale: [1, 1.3, 1]
              }}
              transition={{ duration: 25, repeat: Infinity }}
              className="absolute bottom-10 left-10 text-amber-400/20"
            >
              <Sparkles size={80} />
            </motion.div>

            <h2 className="text-5xl md:text-7xl font-black gradient-text mb-6 relative z-10">
              Ready to transform your
              <br />
              crypto experience?
            </h2>
            
            <p className="text-2xl md:text-3xl text-gray-700 mb-12 max-w-3xl mx-auto relative z-10">
              Join thousands of users already managing crypto directly from X
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center relative z-10">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(234, 179, 8, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-xl px-12 py-6 flex items-center space-x-3 group"
              >
                <Twitter size={24} className="group-hover:rotate-12 transition-transform" />
                <span>Start Now - It's Free</span>
                <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary text-xl px-12 py-6"
              >
                View Documentation
              </motion.button>
            </div>

            <p className="mt-8 text-gray-600 text-sm relative z-10">
              No credit card required • Set up in 30 seconds • Cancel anytime
            </p>
          </div>
        </motion.div>
      </ScrollReveal>
    </section>
  );
}
