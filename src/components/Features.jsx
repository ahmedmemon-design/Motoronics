import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, ShieldCheck, Zap, Search, Users, BarChart, Car, TrendingUp, Clock, Star, Award, Globe } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Search,
      title: 'Smart Search',
      description: 'AI-powered search to find your perfect match',
      color: 'from-red-500 to-pink-500',
      bgColor: '#ef444420'
    },
    {
      icon: ShieldCheck,
      title: 'Verified Listings',
      description: '200-point inspection process for every car',
      color: 'from-red-600 to-orange-500',
      bgColor: '#dc262620'
    },
    {
      icon: DollarSign,
      title: 'Best Price',
      description: 'Price match guarantee & market insights',
      color: 'from-red-700 to-red-500',
      bgColor: '#b91c1c20'
    },
    {
      icon: Zap,
      title: 'Quick Process',
      description: 'Complete transactions in 24 hours',
      color: 'from-orange-500 to-yellow-500',
      bgColor: '#f9731620'
    },
    {
      icon: Users,
      title: 'Trusted Community',
      description: 'Join 100K+ verified members',
      color: 'from-red-500 to-purple-500',
      bgColor: '#ef444420'
    },
    {
      icon: BarChart,
      title: 'Market Insights',
      description: 'Real-time pricing & trend analysis',
      color: 'from-pink-500 to-red-500',
      bgColor: '#ec489920'
    },
  ];

  const stats = [
    { icon: Car, value: '10,000+', label: 'Cars Listed' },
    { icon: Users, value: '50,000+', label: 'Happy Customers' },
    { icon: Star, value: '4.9/5', label: 'Customer Rating' },
    { icon: TrendingUp, value: '95%', label: 'Success Rate' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <section className="py-24 bg-gradient-to-b from-white to-red-50/50 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-red-50 px-6 py-3 rounded-full mb-6"
          >
            <Award className="h-5 w-5 text-red-600" />
            <span className="text-red-600 font-semibold">Why Choose Us</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Experience The{' '}
            <span className="relative">
              <span className="relative z-10 bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                Motoronics
              </span>
              <span className="absolute -bottom-2 left-0 right-0 h-3 bg-red-200/50 -z-0 rounded-lg" />
            </span>{' '}
            Difference
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've reimagined car buying and selling with cutting-edge technology 
            and customer-first approach
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                y: -10,
                transition: { type: "spring", stiffness: 300 }
              }}
              className="group relative"
            >
              {/* Background Glow Effect */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"
                style={{
                  backgroundColor: feature.bgColor
                }}
              />
              
              <div className="relative bg-white rounded-2xl p-8 shadow-xl border border-gray-100 group-hover:shadow-2xl transition-all duration-300">
                {/* Icon Container */}
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.color} mb-6`}
                >
                  <feature.icon className="h-8 w-8 text-white" />
                </motion.div>
                
                {/* Title & Description */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {feature.description}
                </p>
                
                {/* Learn More Link */}
                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center space-x-2 text-red-600 font-semibold group/link"
                >
                  <span>Learn more</span>
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="group-hover/link:translate-x-1 transition-transform"
                  >
                    →
                  </motion.span>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-red-600 to-orange-500 rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex p-4 bg-white/10 rounded-2xl mb-4">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-red-100 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;