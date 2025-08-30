'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function BackgroundElements() {
  const [isClient, setIsClient] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });

  useEffect(() => {
    setIsClient(true);
    if (typeof window !== 'undefined') {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });

      const handleResize = () => {
        setDimensions({
          width: window.innerWidth,
          height: window.innerHeight
        });
      };

      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
    return undefined;
  }, []);

  // Create background elements array
  const backgroundElements = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    size: Math.random() * 400 + 200,
    initialX: isClient ? Math.random() * dimensions.width : Math.random() * 1200,
    initialY: isClient ? Math.random() * dimensions.height : Math.random() * 800,
    duration: Math.random() * 10 + 20,
    delay: Math.random() * 5,
  }));

  if (!isClient) {
    return (
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Base gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
      
      {/* Animated gradient orbs */}
      {backgroundElements.map((element) => (
        <motion.div
          key={element.id}
          className="absolute rounded-full blur-3xl opacity-20"
          style={{
            width: element.size,
            height: element.size,
            background: `radial-gradient(circle, ${
              ['#60a5fa', '#34d399', '#a78bfa', '#fbbf24'][element.id % 4]
            } 0%, transparent 70%)`,
          }}
          initial={{ 
            opacity: 0,
            x: element.initialX,
            y: element.initialY,
            scale: 0.5
          }}
          animate={{ 
            opacity: [0, 0.3, 0.1, 0.2],
            x: [
              element.initialX,
              element.initialX + (Math.random() - 0.5) * 600,
              element.initialX + (Math.random() - 0.5) * 400,
              element.initialX
            ],
            y: [
              element.initialY,
              element.initialY + (Math.random() - 0.5) * 400,
              element.initialY + (Math.random() - 0.5) * 600,
              element.initialY
            ],
            scale: [0.5, 1.2, 0.8, 1]
          }}
          transition={{
            duration: element.duration,
            delay: element.delay,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear"
          }}
        />
      ))}

      {/* Floating particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 bg-gray-400 rounded-full opacity-30"
          initial={{
            x: isClient ? Math.random() * dimensions.width : Math.random() * 1200,
            y: isClient ? Math.random() * dimensions.height : Math.random() * 800,
            opacity: 0
          }}
          animate={{
            y: [
              isClient ? Math.random() * dimensions.height : Math.random() * 800,
              -100
            ],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: Math.random() * 8 + 10,
            delay: Math.random() * 5,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear"
          }}
        />
      ))}

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(176, 176, 176, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(176, 176, 176, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />
    </div>
  );
}
