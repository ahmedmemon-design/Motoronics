import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import { Car } from 'lucide-react';
import './App.css'

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [animationStep, setAnimationStep] = useState(0);

  useEffect(() => {
    // Step-by-step animation sequence
    const step1 = setTimeout(() => setAnimationStep(1), 800); // Logo entrance
    const step2 = setTimeout(() => setAnimationStep(2), 1600); // Text animation
    const step3 = setTimeout(() => setAnimationStep(3), 2400); // Loading dots
    const step4 = setTimeout(() => setAnimationStep(4), 3200); // Final glow
    const finish = setTimeout(() => {
      setIsLoading(false);
    }, 4500); // Total 4.5 seconds

    const contentTimer = setTimeout(() => {
      setShowContent(true);
    }, 500);

    return () => {
      clearTimeout(step1);
      clearTimeout(step2);
      clearTimeout(step3);
      clearTimeout(step4);
      clearTimeout(finish);
      clearTimeout(contentTimer);
    };
  }, []);

  const logoAnimation = {
    initial: { 
      scale: 0,
      rotate: -180,
      opacity: 0
    },
    animate: {
      scale: 1,
      rotate: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
        delay: 0.2
      }
    }
  };

  const textAnimation = {
    hidden: { width: 0, opacity: 0 },
    visible: (custom) => ({
      width: "100%",
      opacity: 1,
      transition: {
        width: {
          duration: 1.5,
          delay: custom * 0.2
        },
        opacity: {
          duration: 0.5,
          delay: custom * 0.2
        }
      }
    })
  };

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        // Opening Loading Animation
        <motion.div
          key="loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-red-900 via-red-800 to-red-700 z-50"
        >
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, rotate: 0 }}
                animate={{ 
                  scale: [1, 1.5, 1],
                  rotate: 360
                }}
                transition={{
                  scale: {
                    duration: 4 + i,
                    repeat: Infinity,
                    ease: "easeInOut"
                  },
                  rotate: {
                    duration: 20 + i * 5,
                    repeat: Infinity,
                    ease: "linear"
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

          <div className="relative">
            {/* Animated Rings */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <motion.div
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.2, 1]
                }}
                transition={{
                  rotate: {
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear"
                  },
                  scale: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                className="absolute inset-0 border-4 border-white/30 rounded-full"
              />
              
              <motion.div
                animate={{ 
                  rotate: -360,
                  scale: [1.2, 1, 1.2]
                }}
                transition={{
                  rotate: {
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear"
                  },
                  scale: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                className="absolute inset-4 border-2 border-white/20 rounded-full"
              />
            </motion.div>

            {/* Logo Center */}
            <div className="relative">
              {/* Logo Container */}
              <motion.div
                variants={logoAnimation}
                initial="initial"
                animate="animate"
                className="relative"
              >
                {/* Glow Effect */}
                {animationStep >= 4 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ 
                      opacity: [0, 1, 0],
                      scale: [1, 1.5, 2]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent rounded-full blur-xl"
                  />
                )}

                <motion.div
                  animate={{ 
                    scale: animationStep >= 1 ? [1, 1.05, 1] : 1,
                    rotate: animationStep >= 1 ? [0, 5, 0, -5, 0] : 0
                  }}
                  transition={{
                    scale: {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    },
                    rotate: {
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }}
                  className="relative w-40 h-40 flex items-center justify-center"
                >
                  {/* Outer Ring Pulse */}
                  <motion.div
                    animate={{ 
                      opacity: [0.3, 1, 0.3],
                      scale: [1, 1.3, 1]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-white/20 to-white/10 rounded-full blur-lg"
                  />
                  
                  {/* Logo Box */}
                  <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-2xl">
                    <motion.img
                      initial={{ scale: 0 }}
                      animate={{ scale: animationStep >= 1 ? 1 : 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                        delay: 0.4
                      }}
                      src="/logo.png"
                      alt="Motoronics"
                      className="h-24 w-auto"
                    />
                  </div>
                </motion.div>
              </motion.div>

              {/* Text Animation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: animationStep >= 2 ? 1 : 0, y: animationStep >= 2 ? 0 : 20 }}
                transition={{ delay: 0.5 }}
                className="mt-10 text-center"
              >
                <div className="overflow-hidden mx-auto w-max">
                  <motion.h1
                    custom={0}
                    variants={textAnimation}
                    initial="hidden"
                    animate={animationStep >= 2 ? "visible" : "hidden"}
                    className="text-4xl font-bold text-white mx-auto"
                    style={{ 
                      borderRight: animationStep >= 2 ? ".15em solid white" : "none",
                      whiteSpace: "nowrap",
                      overflow: "hidden"
                    }}
                  >
                    Motoronics
                  </motion.h1>
                </div>
                
                <div className="overflow-hidden mx-auto w-max mt-2">
                  <motion.p
                    custom={1}
                    variants={textAnimation}
                    initial="hidden"
                    animate={animationStep >= 2 ? "visible" : "hidden"}
                    className="text-xl text-white/80"
                    style={{ 
                      whiteSpace: "nowrap",
                      overflow: "hidden"
                    }}
                  >
                    Revolutionizing Car Trade
                  </motion.p>
                </div>
              </motion.div>

              {/* Loading Dots with Progress Bar */}
              <div className="mt-12">
                {/* Progress Bar */}
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: animationStep >= 3 ? "100%" : "0%" }}
                  transition={{ duration: 2, delay: 2 }}
                  className="h-1 bg-gradient-to-r from-white/30 via-white to-white/30 rounded-full mb-6 mx-auto max-w-xs"
                />

                {/* Loading Dots */}
                {animationStep >= 3 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-center space-x-3"
                  >
                    {[0, 1, 2, 3, 4].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ 
                          scale: [1, 1.5, 1],
                          backgroundColor: [
                            "#ffffff40", 
                            "#ffffff", 
                            "#ffffff40"
                          ]
                        }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          delay: i * 0.1
                        }}
                        className="w-4 h-4 bg-white/40 rounded-full"
                      />
                    ))}
                  </motion.div>
                )}

                {/* Loading Text */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: animationStep >= 3 ? 1 : 0 }}
                  className="text-center mt-6"
                >
                  <p className="text-white/60 text-sm font-medium">
                    {animationStep < 3 ? "Initializing..." : 
                     animationStep < 4 ? "Loading Experience..." : 
                     "Almost Ready..."}
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Bottom Decoration */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="absolute -bottom-10 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent"
            />
          </div>

          {/* Background Cars Animation */}
          <div className="absolute bottom-0 left-0 right-0 overflow-hidden h-40 opacity-20">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ x: "-100%" }}
                animate={{ x: "100vw" }}
                transition={{
                  duration: 10 + i * 2,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 3
                }}
                className="absolute bottom-10"
                style={{ bottom: `${10 + i * 40}px` }}
              >
                <Car className="h-8 w-8 text-white" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      ) : (
        // Main Content
        <motion.div
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="min-h-screen flex flex-col"
        >
          {/* Animated Background Elements */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  x: [0, Math.random() * 100 - 50],
                  y: [0, Math.random() * 100 - 50],
                  rotate: 360
                }}
                transition={{
                  x: {
                    duration: Math.random() * 15 + 15,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut"
                  },
                  y: {
                    duration: Math.random() * 15 + 15,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut"
                  },
                  rotate: {
                    duration: Math.random() * 30 + 30,
                    repeat: Infinity,
                    ease: "linear"
                  }
                }}
                className="absolute"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  width: `${Math.random() * 200 + 50}px`,
                  height: `${Math.random() * 200 + 50}px`,
                  background: `radial-gradient(circle, rgba(220, 38, 38, 0.03) 0%, transparent 70%)`,
                  borderRadius: '50%'
                }}
              />
            ))}
          </div>

          <Header />
          <main className="flex-grow">
            <Hero />
            <Features />
            <HowItWorks />
            <CallToAction />
          </main>
          <Footer />
          
          {/* Floating Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.2, type: "spring" }}
            className="fixed bottom-6 right-6 flex flex-col space-y-3 z-50"
          >
            {/* Chat Button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              animate={{ 
                boxShadow: [
                  "0 0 20px rgba(220, 38, 38, 0.5)",
                  "0 0 30px rgba(220, 38, 38, 0.8)",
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
              className="bg-gradient-to-r from-red-600 to-orange-500 text-white p-4 rounded-full shadow-2xl"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </motion.button>
            
            {/* Scroll to Top */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-white text-red-600 p-4 rounded-full shadow-2xl border-2 border-red-100"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </motion.button>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1]
            }}
            transition={{
              rotate: {
                duration: 40,
                repeat: Infinity,
                ease: "linear"
              },
              scale: {
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
            className="fixed top-1/4 left-10 w-64 h-64 bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-full blur-3xl -z-10"
          />
          <motion.div
            animate={{ 
              rotate: -360,
              scale: [1, 1.2, 1]
            }}
            transition={{
              rotate: {
                duration: 50,
                repeat: Infinity,
                ease: "linear"
              },
              scale: {
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
            className="fixed bottom-1/4 right-10 w-80 h-80 bg-gradient-to-l from-red-500/10 to-pink-500/10 rounded-full blur-3xl -z-10"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;