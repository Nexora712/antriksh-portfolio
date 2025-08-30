'use client';

import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Mail, 
  Send, 
  User, 
  MessageSquare,
  MapPin,
  Phone,
  Linkedin,
  Github,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface ContactMethodProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  href: string;
  delay: number;
}

interface FloatingFormElementProps {
  delay: number;
  x: string;
  y: string;
}

const FloatingFormElement: React.FC<FloatingFormElementProps> = ({ delay, x, y }) => (
  <motion.div
    className="absolute pointer-events-none select-none hidden lg:block"
    style={{ left: x, top: y }}
    initial={{ opacity: 0, scale: 0, rotate: -180 }}
    animate={{
      opacity: [0, 0.4, 0.6, 0.4, 0],
      scale: [0, 1, 1.2, 1, 0],
      rotate: [0, 180, 360],
      y: [0, -50, 0, -25, 0],
    }}
    transition={{
      duration: 15,
      delay,
      repeat: Infinity,
      repeatDelay: 10,
      ease: [0.25, 0.46, 0.45, 0.94]
    }}
  >
    <div className="p-3 rounded-xl bg-surface/30 border border-border backdrop-blur-sm">
      <Mail size={16} className="text-accent-blue/50" />
    </div>
  </motion.div>
);

const ContactMethod: React.FC<ContactMethodProps> = ({ icon, title, value, href, delay }) => {
  const [ref, inView] = useInView({
    threshold: 0.5,
    triggerOnce: true
  });

  return (
    <motion.a
      ref={ref}
      href={href}
      target={href.startsWith('http') ? '_blank' : '_self'}
      rel={href.startsWith('http') ? 'noopener noreferrer' : ''}
      initial={{ 
        opacity: 0, 
        y: 60,
        rotateY: -15
      }}
      animate={inView ? {
        opacity: 1,
        y: 0,
        rotateY: 0,
        transition: {
          duration: 0.8,
          delay,
          ease: [0.16, 1, 0.3, 1]
        }
      } : {}}
      whileHover={{
        y: -8,
        rotateY: 5,
        scale: 1.05,
        transition: {
          type: 'spring',
          stiffness: 300
        }
      }}
      className="group relative block"
      style={{ perspective: '1000px' }}
    >
      <div className="relative p-6 bg-gradient-to-br from-surface/60 to-surface-elevated/40 
                    border border-border rounded-2xl backdrop-blur-sm
                    group-hover:border-accent-blue group-hover:shadow-2xl group-hover:shadow-accent-blue/20
                    transition-all duration-500 transform-gpu">
        
        <div className="flex items-center gap-4 mb-3">
          <div className="p-3 rounded-xl bg-accent-blue/10 group-hover:bg-accent-blue/20 transition-colors">
            {icon}
          </div>
          <div>
            <h4 className="font-space-grotesk font-semibold text-white group-hover:text-accent-blue transition-colors">
              {title}
            </h4>
          </div>
        </div>
        
        <p className="font-inter text-sm text-light-grey group-hover:text-white transition-colors">
          {value}
        </p>

        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <ExternalLink size={16} className="text-accent-blue" />
        </div>

        {/* Hover Glow */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          animate={{
            boxShadow: 'inset 0 0 20px rgba(96, 165, 250, 0)'
          }}
          whileHover={{
            boxShadow: 'inset 0 0 20px rgba(96, 165, 250, 0.3)'
          }}
          transition={{ duration: 0.4 }}
        />
      </div>
    </motion.a>
  );
};

const Contact: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: false
  });

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const y = useTransform(scrollYProgress, [0, 1], [0, -30]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      // Simulate form submission - replace with actual submission logic
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitted(true);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: <Mail size={20} className="text-accent-blue" />,
      title: 'Email',
      value: 'antrikshmahato11@gmail.com',
      href: 'antrikshmahato11@gmail.com'
    },
    {
      icon: <MapPin size={20} className="text-accent-green" />,
      title: 'Location',
      value: 'New Delhi, India',
      href: 'https://www.google.com/maps/place/Street+Number+36,+Sadh+Nagar+II,+Palam,+Delhi,+110045/@28.592144,77.0916367,17z/data=!3m1!4b1!4m6!3m5!1s0x390d1b5d2ae50259:0xe4b2d02b966a6735!8m2!3d28.592144!4d77.0916367!16s%2Fg%2F11hcjrd0_t?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D'
    },
    {
      icon: <Linkedin size={20} className="text-accent-purple" />,
      title: 'LinkedIn',
      value: 'Connect with me',
      href: 'https://www.linkedin.com/in/antrikshmahato?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app'
    },
    {
      icon: <Github size={20} className="text-accent-yellow" />,
      title: 'GitHub',
      value: 'View my projects',
      href: 'https://github.com/antrikshmahato'
    }
  ];

  const floatingElements = [
    { delay: 3, x: '10%', y: '15%' },
    { delay: 6, x: '85%', y: '20%' },
    { delay: 9, x: '15%', y: '80%' },
    { delay: 12, x: '80%', y: '75%' }
  ];

  return (
    <section ref={ref} className="relative py-32 bg-black overflow-hidden">
      {/* Floating Elements */}
      <AnimatePresence>
        {inView && floatingElements.map((element, index) => (
          <FloatingFormElement key={index} {...element} />
        ))}
      </AnimatePresence>

      {/* Background Elements */}
      <motion.div
        style={{ y }}
        className="absolute inset-0"
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent-purple/5 rounded-full blur-[100px]" />
      </motion.div>

      <div className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
          } : {}}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? {
              scale: 1,
              transition: { delay: 0.2, duration: 0.6, type: 'spring' }
            } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent-blue/10 border border-accent-blue/20 
                     rounded-full mb-6"
          >
            <Sparkles size={16} className="text-accent-blue" />
            <span className="text-xs font-inter font-medium text-accent-blue tracking-wide uppercase">
              Let's Connect
            </span>
          </motion.div>

          <h2 className="font-space-grotesk font-bold text-clamp-heading text-white mb-6">
            Get In{' '}
            <span className="bg-gradient-to-r from-accent-blue via-accent-green to-accent-purple 
                           bg-clip-text text-transparent">
              Touch
            </span>
          </h2>

          <p className="font-inter text-clamp-body text-light-grey max-w-3xl mx-auto leading-relaxed">
            Ready to collaborate, discuss opportunities, or just have a conversation about technology? 
            I'd love to hear from you. Drop me a message and let's create something amazing together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? {
              opacity: 1,
              x: 0,
              transition: { delay: 0.4, duration: 0.8 }
            } : {}}
            className="lg:col-span-1"
          >
            <h3 className="font-space-grotesk font-bold text-2xl text-white mb-8">
              Contact Information
            </h3>
            
            <div className="space-y-6">
              {contactMethods.map((method, index) => (
                <ContactMethod
                  key={method.title}
                  icon={method.icon}
                  title={method.title}
                  value={method.value}
                  href={method.href}
                  delay={0.6 + (index * 0.1)}
                />
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? {
              opacity: 1,
              x: 0,
              transition: { delay: 0.6, duration: 0.8 }
            } : {}}
            className="lg:col-span-2"
          >
            <div className="relative p-8 bg-gradient-to-br from-surface/60 to-surface-elevated/40 
                          border border-border rounded-2xl backdrop-blur-sm">
              
              <h3 className="font-space-grotesk font-bold text-2xl text-white mb-2">
                Send me a message
              </h3>
              <p className="font-inter text-sm text-light-grey mb-8">
                I'll get back to you as soon as possible.
              </p>

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Name & Email Row */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.8, duration: 0.5 }}
                        >
                          <div className="relative">
                            <User size={16} className="absolute left-4 top-4 text-medium-grey pointer-events-none" />
                            <input
                              type="text"
                              name="name"
                              placeholder="Your Name"
                              value={formData.name}
                              onChange={handleChange}
                              className={`w-full pl-12 pr-4 py-4 rounded-xl bg-black/20 border backdrop-blur-sm
                                       font-inter text-white placeholder:text-medium-grey
                                       focus:outline-none focus:ring-2 transition-all duration-300
                                       ${errors.name 
                                         ? 'border-error focus:ring-error/50' 
                                         : 'border-border focus:border-accent-blue focus:ring-accent-blue/50'}`}
                            />
                          </div>
                          {errors.name && (
                            <motion.p
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="mt-2 text-xs text-error flex items-center gap-1"
                            >
                              <AlertCircle size={12} />
                              {errors.name}
                            </motion.p>
                          )}
                        </motion.div>
                      </div>

                      <div>
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1, duration: 0.5 }}
                        >
                          <div className="relative">
                            <Mail size={16} className="absolute left-4 top-4 text-medium-grey pointer-events-none" />
                            <input
                              type="email"
                              name="email"
                              placeholder="Your Email"
                              value={formData.email}
                              onChange={handleChange}
                              className={`w-full pl-12 pr-4 py-4 rounded-xl bg-black/20 border backdrop-blur-sm
                                       font-inter text-white placeholder:text-medium-grey
                                       focus:outline-none focus:ring-2 transition-all duration-300
                                       ${errors.email 
                                         ? 'border-error focus:ring-error/50' 
                                         : 'border-border focus:border-accent-blue focus:ring-accent-blue/50'}`}
                            />
                          </div>
                          {errors.email && (
                            <motion.p
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="mt-2 text-xs text-error flex items-center gap-1"
                            >
                              <AlertCircle size={12} />
                              {errors.email}
                            </motion.p>
                          )}
                        </motion.div>
                      </div>
                    </div>

                    {/* Subject */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.2, duration: 0.5 }}
                    >
                      <input
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={`w-full px-4 py-4 rounded-xl bg-black/20 border backdrop-blur-sm
                                 font-inter text-white placeholder:text-medium-grey
                                 focus:outline-none focus:ring-2 transition-all duration-300
                                 ${errors.subject 
                                   ? 'border-error focus:ring-error/50' 
                                   : 'border-border focus:border-accent-blue focus:ring-accent-blue/50'}`}
                      />
                      {errors.subject && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-2 text-xs text-error flex items-center gap-1"
                        >
                          <AlertCircle size={12} />
                          {errors.subject}
                        </motion.p>
                      )}
                    </motion.div>

                    {/* Message */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.4, duration: 0.5 }}
                    >
                      <div className="relative">
                        <MessageSquare size={16} className="absolute left-4 top-4 text-medium-grey pointer-events-none" />
                        <textarea
                          name="message"
                          rows={6}
                          placeholder="Your message..."
                          value={formData.message}
                          onChange={handleChange}
                          className={`w-full pl-12 pr-4 py-4 rounded-xl bg-black/20 border backdrop-blur-sm
                                   font-inter text-white placeholder:text-medium-grey resize-none
                                   focus:outline-none focus:ring-2 transition-all duration-300
                                   ${errors.message 
                                     ? 'border-error focus:ring-error/50' 
                                     : 'border-border focus:border-accent-blue focus:ring-accent-blue/50'}`}
                        />
                      </div>
                      {errors.message && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-2 text-xs text-error flex items-center gap-1"
                        >
                          <AlertCircle size={12} />
                          {errors.message}
                        </motion.p>
                      )}
                    </motion.div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.6, duration: 0.5 }}
                      whileHover={!isSubmitting ? { 
                        scale: 1.02, 
                        y: -2,
                        transition: { type: 'spring', stiffness: 300 }
                      } : {}}
                      whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                      className={`w-full py-4 rounded-xl font-inter font-semibold text-sm
                               transition-all duration-300 flex items-center justify-center gap-2
                               ${isSubmitting 
                                 ? 'bg-medium-grey text-dark-grey cursor-not-allowed' 
                                 : 'bg-gradient-to-r from-accent-blue to-accent-green text-black hover:shadow-lg hover:shadow-accent-blue/30'}`}
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-4 h-4 border-2 border-dark-grey border-t-transparent rounded-full"
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send Message
                          <ArrowRight size={16} />
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-6
                               ${submitStatus === 'success' ? 'bg-success/20 text-success' : 'bg-error/20 text-error'}`}
                    >
                      {submitStatus === 'success' ? <CheckCircle size={32} /> : <AlertCircle size={32} />}
                    </motion.div>
                    
                    <h3 className="font-space-grotesk font-bold text-xl text-white mb-3">
                      {submitStatus === 'success' ? 'Message Sent!' : 'Something went wrong'}
                    </h3>
                    
                    <p className="font-inter text-light-grey mb-6">
                        {submitStatus === 'success' ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            className="space-y-4"
                        >
                            <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                >
                                <Mail size={24} className="text-green-400" />
                                </motion.div>
                            </div>
                            
                            <h3 className="text-xl font-semibold text-white mb-2">Message Sent Successfully!</h3>
                            <p className="text-gray-300 mb-4">
                                Thank you for reaching out! I'll get back to you as soon as possible.
                            </p>
                            </div>
                            
                            {/* Subtle Developer Credit */}
                            <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            className="pt-4 border-t border-white/10"
                            >
                            <div className="flex items-center justify-center gap-2 text-xs text-gray-500 group">
                                <Sparkles size={12} className="text-purple-400/60" />
                                <span>Portfolio enhanced by</span>
                                <a
                                href="https://achyut-portfolio-2025.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-purple-400 hover:text-purple-300 transition-colors font-medium"
                                >
                                Achyut Pandey
                                </a>
                                <ExternalLink size={10} className="text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            </motion.div>
                        </motion.div>
                        ) : (
                        'Please try again or contact me directly via email.'
                        )}
                    </p>
                    
                    <motion.button
                      onClick={() => {
                        setSubmitted(false);
                        setSubmitStatus(null);
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 bg-surface border border-border rounded-xl text-white 
                               font-inter font-medium hover:border-accent-blue transition-colors"
                    >
                      Send Another Message
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
