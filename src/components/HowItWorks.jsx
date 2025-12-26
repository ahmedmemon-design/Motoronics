import React from 'react';
import { motion } from 'framer-motion';
import { Search, MessageCircle, Car, CheckCircle, Clock, DollarSign, Shield, Users } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      title: 'Find Your Car',
      description: 'Browse through thousands of verified listings',
      step: '01',
      color: 'from-red-500 to-orange-500'
    },
    {
      icon: MessageCircle,
      title: 'Contact Seller',
      description: 'Connect directly with sellers through our platform',
      step: '02',
      color: 'from-orange-500 to-yellow-500'
    },
    {
      icon: Car,
      title: 'Test Drive',
      description: 'Schedule a test drive at your convenience',
      step: '03',
      color: 'from-yellow-500 to-green-500'
    },
    {
      icon: CheckCircle,
      title: 'Complete Purchase',
      description: 'Secure transaction with our escrow service',
      step: '04',
      color: 'from-green-500 to-blue-500'
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-red-50/30 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            How It <span className="text-motoronics-red">Works</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Simple, transparent process from start to finish
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-red-400 via-orange-400 to-green-400 -z-10"></div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 text-center border border-gray-100">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-red-600 to-orange-500 text-white text-xl font-bold mb-6">
                    {step.step}
                  </div>
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${step.color} mb-6`}>
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;