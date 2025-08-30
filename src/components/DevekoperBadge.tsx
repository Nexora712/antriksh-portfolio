'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, ExternalLink, X, Sparkles } from 'lucide-react';

const DeveloperBadge: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, x: 20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 2 }}
      className="fixed bottom-20 right-4 z-40 sm:right-8"
    >
      <AnimatePresence>
        {!isExpanded ? (
          <motion.button
            key="collapsed"
            onClick={() => setIsExpanded(true)}
            className="group w-12 h-12 bg-gradient-to-br from-purple-600/90 to-blue-600/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:shadow-xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            layout
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <Code size={18} className="text-white" />
            </motion.div>
          </motion.button>
        ) : (
          <motion.div
            key="expanded"
            className="bg-gradient-to-br from-purple-900/95 to-blue-900/95 backdrop-blur-sm rounded-2xl border border-purple-500/30 shadow-2xl p-4 min-w-[280px]"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            layout
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Sparkles size={14} className="text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm">AI-Powered Development</h4>
                  <p className="text-purple-200 text-xs opacity-80">Crafted with intelligence</p>
                </div>
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-gray-400 hover:text-white transition-colors p-1"
              >
                <X size={14} />
              </button>
            </div>
            
            <div className="space-y-3">
              <p className="text-gray-300 text-sm leading-relaxed">
                This portfolio was developed with cutting-edge AI assistance and modern web technologies.
              </p>
              
              <div className="flex items-center gap-2">
                <a
                  href="https://achyut-portfolio-2025.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 hover:from-purple-500/30 hover:to-blue-500/30 rounded-lg border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 group flex-1"
                >
                  <span className="text-white text-sm font-medium">Achyut Pandey</span>
                  <ExternalLink size={12} className="text-purple-300 group-hover:translate-x-0.5 transition-transform" />
                </a>
                
                <a
                  href="mailto:achyutpandey1212@gmail.com"
                  className="px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                  title="Contact Developer"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Code size={14} className="text-white" />
                  </motion.div>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default DeveloperBadge;
