import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, TrendingUp, Sparkles } from 'lucide-react';

const CallToAction = () => {
  return (
    <section className="py-24 bg-gradient-to-r from-red-600 via-red-700 to-orange-600 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              rotate: 360,
              scale: [1, 1.2, 1]
            }}
            transition={{
              rotate: {
                duration: 20 + i * 10,
                repeat: Infinity,
                ease: "linear"
              },
              scale: {
                duration: 4 + i,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
              background: `radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)`,
              borderRadius: '50%'
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-white/20 px-6 py-3 rounded-full mb-6 backdrop-blur-sm"
          >
            <Sparkles className="h-5 w-5 text-white" />
            <span className="text-white font-semibold">Limited Time Offer</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Ready to Find Your{' '}
            <span className="relative">
              <span className="relative z-10">Dream Car?</span>
              <motion.span
                animate={{ 
                  width: ["0%", "100%", "0%"],
                  left: ["0%", "0%", "100%"]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute bottom-2 h-4 bg-white/30 -z-0 rounded-lg"
                style={{ width: "100%" }}
              />
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-red-100 mb-10 max-w-2xl mx-auto"
          >
            Join thousands of satisfied customers who found their perfect vehicle with Motoronics
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  "0 0 30px rgba(255, 255, 255, 0.3)",
                  "0 0 50px rgba(255, 255, 255, 0.5)",
                  "0 0 30px rgba(255, 255, 255, 0.3)"
                ]
              }}
              transition={{
                boxShadow: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
              className="bg-white text-red-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all duration-300 flex items-center justify-center space-x-3 shadow-2xl"
            >
              <span className="text-lg">Get Started Now</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all duration-300 shadow-2xl"
            >
              Schedule a Demo
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="grid md:grid-cols-3 gap-8"
          >
            <div className="flex flex-col items-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <Shield className="h-12 w-12 text-white mb-4" />
              </motion.div>
              <div className="text-3xl font-bold text-white">100% Secure</div>
              <div className="text-red-200">Transactions</div>
            </div>
            
            <div className="flex flex-col items-center">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <TrendingUp className="h-12 w-12 text-white mb-4" />
              </motion.div>
              <div className="text-3xl font-bold text-white">10K+</div>
              <div className="text-red-200">Successful Sales</div>
            </div>
            
            <div className="flex flex-col items-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="relative h-12 w-12 mb-4"
              >
                <div className="absolute inset-0 border-4 border-white/30 rounded-full animate-ping"></div>
                <div className="absolute inset-2 border-2 border-white rounded-full"></div>
              </motion.div>
              <div className="text-3xl font-bold text-white">24/7</div>
              <div className="text-red-200">Support</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;