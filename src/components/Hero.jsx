import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Car, Shield, TrendingUp, ArrowRight, CheckCircle, Sparkles, ChevronRight } from 'lucide-react';

const Hero = () => {
  const [showParticles, setShowParticles] = useState(false);
  
  useEffect(() => {
    setShowParticles(true);
  }, []);

  const features = [
    { icon: Shield, text: 'Verified Cars', color: 'text-red-500' },
    { icon: CheckCircle, text: 'Trusted Sellers', color: 'text-green-500' },
    { icon: TrendingUp, text: 'Best Prices', color: 'text-orange-500' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-white via-red-50/30 to-white">
      {/* Animated Particles */}
      {showParticles && [...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="particle"
          initial={{ 
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            width: Math.random() * 10 + 5,
            height: Math.random() * 10 + 5,
            opacity: 0
          }}
          animate={{ 
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight - 100,
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: Math.random() * 4 + 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{
            rotate: {
              duration: 40,
              repeat: Infinity,
              ease: "linear"
            },
            scale: {
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-red-500/5 to-orange-500/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            rotate: -360,
            scale: [1, 1.1, 1]
          }}
          transition={{
            rotate: {
              duration: 50,
              repeat: Infinity,
              ease: "linear"
            },
            scale: {
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
          className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-red-500/5 to-pink-500/5 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Content */}
          <motion.div
            variants={itemVariants}
            className="text-center lg:text-left"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center space-x-2 bg-red-50 px-4 py-2 rounded-full mb-6"
            >
              <Sparkles className="h-4 w-4 text-red-500" />
              <span className="text-sm font-semibold text-red-600">
                #1 Platform for Car Enthusiasts
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight"
            >
              Find Your{' '}
              <span className="gradient-text">Dream Car</span>
              <br />
              <span className="relative">
                <span className="relative z-10">Today</span>
                <motion.span
                  animate={{ 
                    width: ["0%", "100%", "0%"],
                    left: ["0%", "0%", "100%"]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute bottom-2 h-3 bg-red-200/50 -z-0 rounded-lg"
                  style={{ width: "100%" }}
                />
              </span>
            </motion.h1>
            
            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-600 mb-8 max-w-2xl"
            >
              Buy, sell, or compare thousands of verified cars. Get the best deals and 
              financing options all in one place. Experience car trading reimagined.
            </motion.p>

            {/* Features */}
            <motion.div
              variants={itemVariants}
              className="mb-10"
            >
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ 
                      scale: 1.05,
                      y: -5,
                      boxShadow: "0 10px 25px -5px rgba(220, 38, 38, 0.3)"
                    }}
                    className="flex items-center space-x-2 bg-white px-5 py-3 rounded-xl shadow-lg border border-gray-100"
                  >
                    <feature.icon className={`h-5 w-5 ${feature.color}`} />
                    <span className="font-semibold text-gray-800">{feature.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(220, 38, 38, 0.5)",
                    "0 0 40px rgba(220, 38, 38, 0.8)",
                    "0 0 20px rgba(220, 38, 38, 0.5)"
                  ]
                }}
                transition={{
                  boxShadow: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                className="btn-primary flex items-center justify-center space-x-3 group"
              >
                <span className="text-lg">Start Exploring</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary group"
              >
                <span className="flex items-center space-x-2">
                  <span>Sell Your Car</span>
                  <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="mt-12 grid grid-cols-3 gap-6"
            >
              {[
                { value: "10K+", label: "Cars Listed" },
                { value: "4.9★", label: "Rating" },
                { value: "95%", label: "Satisfaction" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - 3D Car Visual */}
          <motion.div
            variants={itemVariants}
            className="relative"
          >
            <motion.div
              animate={{ 
                rotateY: [0, 5, 0, -5, 0],
                y: [0, -10, 0]
              }}
              transition={{
                rotateY: {
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
              className="relative mx-auto max-w-2xl"
            >
              {/* Floating Car Container */}
              <motion.div
                animate={{ 
                  rotate: [0, 1, 0, -1, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-2xl border border-gray-200"
              >
                {/* Car Illustration with Glow */}
                <div className="relative">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.05, 1],
                      opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-2xl blur-xl"
                  />
                  
                  <div className="relative bg-gradient-to-r from-red-600 to-orange-500 rounded-2xl p-12">
                    <div className="relative">
                      <Car className="h-48 w-48 mx-auto text-white/90" />
                      <motion.div
                        animate={{ 
                          rotate: 360,
                        }}
                        transition={{
                          duration: 20,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                        className="absolute inset-0 border-4 border-white/20 rounded-full"
                      />
                    </div>
                  </div>
                  
                  {/* Floating Badges */}
                  <motion.div
                    animate={{ y: [-10, 10, -10] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute -top-4 -left-4 bg-white px-4 py-2 rounded-lg shadow-lg border border-red-100"
                  >
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-sm font-semibold text-gray-800">Verified</span>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    animate={{ y: [10, -10, 10] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5
                    }}
                    className="absolute -bottom-4 -right-4 bg-white px-4 py-2 rounded-lg shadow-lg border border-red-100"
                  >
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-red-500 rounded-full animate-pulse" />
                      <span className="text-sm font-semibold text-gray-800">Hot Deal</span>
                    </div>
                  </motion.div>
                </div>
                
                {/* Price Tag */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 200,
                    delay: 1
                  }}
                  className="mt-8 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-4 border border-red-100"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-sm text-gray-600">Starting from</div>
                      <div className="text-2xl font-bold text-gray-900">$25,999</div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors"
                    >
                      View Details
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
              
              {/* Floating Elements Around */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    rotate: 360,
                    scale: [0.8, 1, 0.8]
                  }}
                  transition={{
                    rotate: {
                      duration: 20 + i * 5,
                      repeat: Infinity,
                      ease: "linear"
                    },
                    scale: {
                      duration: 3 + i,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }}
                  className={`absolute ${i === 0 ? '-top-6 -left-6' : i === 1 ? '-top-6 -right-6' : i === 2 ? '-bottom-6 -left-6' : '-bottom-6 -right-6'} w-12 h-12 bg-gradient-to-br from-red-200 to-orange-200 rounded-full blur opacity-30`}
                />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center space-y-2">
          <span className="text-sm text-gray-500">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-red-300 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-1 h-3 bg-red-500 rounded-full mt-2"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;