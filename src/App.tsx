import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import ContactForm from './components/ContactForm';
import AuthModal from './components/AuthModal';
import { supabase } from './lib/supabase';

const LOGO_URL = "/eshika-logo.jpg";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark font-sans transition-colors duration-300 antialiased selection:bg-primary selection:text-white min-h-screen">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex-shrink-0 flex items-center gap-3">
              <div className="h-10 w-10 relative">
                <img alt="TYC Organisation logo" width="60" height="60" loading="lazy" className="h-full object-contain rounded-md" src={LOGO_URL} referrerPolicy="no-referrer" />
              </div>
              <span className="text-2xl font-bold font-display tracking-tight dark:text-white">TYC</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a className="text-text-light dark:text-text-dark hover:text-primary dark:hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors" href="#">Home</a>
              <a className="text-text-muted-light dark:text-text-muted-dark hover:text-primary dark:hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors" href="#classes">Recorded Classes</a>
              <a className="text-text-muted-light dark:text-text-muted-dark hover:text-primary dark:hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors" href="#workshops">Workshops</a>
              <a className="text-text-muted-light dark:text-text-muted-dark hover:text-primary dark:hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors" href="#services">Services</a>
            </div>
            <div className="flex items-center space-x-4">
              {user ? (
                <button 
                  onClick={() => supabase.auth.signOut()}
                  className="hidden md:inline-flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-full shadow-sm text-sm font-medium text-text-light dark:text-text-dark bg-surface-light dark:bg-surface-dark hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
                >
                  Sign Out
                </button>
              ) : (
                <button 
                  onClick={() => setIsAuthModalOpen(true)}
                  className="hidden md:inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-primary hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all"
                >
                  Sign In
                </button>
              )}
              <button 
                className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary" 
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <span className="material-symbols-outlined">{isMobileMenuOpen ? 'close' : 'menu'}</span>
              </button>
            </div>
          </div>
        </div>
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-surface-light dark:bg-surface-dark border-b border-gray-200 dark:border-gray-700">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a className="text-text-light dark:text-text-dark hover:text-primary dark:hover:text-primary block px-3 py-2 rounded-md text-base font-medium" href="#">Home</a>
              <a className="text-text-muted-light dark:text-text-muted-dark hover:text-primary dark:hover:text-primary block px-3 py-2 rounded-md text-base font-medium" href="#classes">Recorded Classes</a>
              <a className="text-text-muted-light dark:text-text-muted-dark hover:text-primary dark:hover:text-primary block px-3 py-2 rounded-md text-base font-medium" href="#workshops">Workshops</a>
              <a className="text-text-muted-light dark:text-text-muted-dark hover:text-primary dark:hover:text-primary block px-3 py-2 rounded-md text-base font-medium" href="#services">Services</a>
              {user ? (
                <button 
                  onClick={() => supabase.auth.signOut()}
                  className="w-full text-left text-text-light dark:text-text-dark bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 block px-3 py-2 rounded-md text-base font-medium mt-4"
                >
                  Sign Out
                </button>
              ) : (
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsAuthModalOpen(true);
                  }}
                  className="w-full text-center text-white bg-primary hover:bg-orange-700 block px-3 py-2 rounded-md text-base font-medium mt-4"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        )}
      </nav>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background-light dark:bg-background-dark hero-pattern pt-20 pb-24 md:pt-32 md:pb-40">
        {/* Animated Background Orbs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-green-500/20 rounded-full mix-blend-multiply filter blur-[128px] animate-blob"></div>
          <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-[128px] animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-accent/20 rounded-full mix-blend-multiply filter blur-[128px] animate-blob animation-delay-4000"></div>
        </div>
        
        <motion.div 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-extrabold font-display tracking-tight text-text-light dark:text-text-dark mb-6">
            <span className="block mb-2">TYC START-UP</span>
            <span className="block text-2xl md:text-3xl font-normal text-text-muted-light dark:text-text-muted-dark mt-4">Where passion meets <span className="gradient-text font-bold">Innovation</span>.</span>
          </motion.h1>
          <motion.p variants={fadeIn} className="mt-4 max-w-2xl mx-auto text-xl text-text-muted-light dark:text-text-muted-dark">
            TYC is your gateway to excellence. We specialize in cutting-edge AI services, professional training, and career placements.
          </motion.p>
          <motion.div variants={fadeIn} className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a className="px-8 py-3.5 border border-transparent text-base font-semibold rounded-full text-white bg-primary hover:bg-orange-600 md:text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1" href="#services">
              Explore Services
            </a>
            <a className="px-8 py-3.5 border border-gray-300 dark:border-gray-600 text-base font-semibold rounded-full text-text-light dark:text-text-dark bg-surface-light dark:bg-surface-dark hover:bg-gray-50 dark:hover:bg-gray-800 md:text-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1" href="#workshops">
              Join a Workshop
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Masterclasses */}
      <section className="py-20 bg-white dark:bg-surface-dark border-t border-gray-100 dark:border-gray-800" id="classes">
        <motion.div 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-text-light dark:text-text-dark">Featured Masterclasses</h2>
            <p className="mt-4 text-lg text-text-muted-light dark:text-text-muted-dark">Learn cutting-edge skills at your own pace with our recorded sessions.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeIn} className="group relative bg-background-light dark:bg-background-dark rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
              <div className="aspect-w-16 aspect-h-9 bg-gray-200 dark:bg-gray-800 relative overflow-hidden h-48 sm:h-64">
                <img src="https://gempages.net/cdn/shop/articles/Thumb_AI_website_builder_1024x1024.jpg?v=1749629050" alt="Website Building using AI" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="p-8">
                <div className="uppercase tracking-wide text-sm text-primary font-semibold">AI Development</div>
                <h3 className="mt-2 text-2xl font-bold text-text-light dark:text-text-dark group-hover:text-primary transition-colors">Website Building using AI</h3>
                <p className="mt-3 text-text-muted-light dark:text-text-muted-dark line-clamp-2">Master the art of creating stunning, functional websites in minutes using the latest Artificial Intelligence tools.</p>
                <div className="mt-6 flex items-center justify-end">
                  <a 
                    href="https://drive.google.com/drive/folders/1pnl_tTmubDc823N7kjyiNuuWwCz-Sv-U?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-medium flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Watch Now <span className="material-symbols-outlined text-sm">play_circle</span>
                  </a>
                </div>
              </div>
            </motion.div>
            <motion.div variants={fadeIn} className="group relative bg-background-light dark:bg-background-dark rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
              <div className="aspect-w-16 aspect-h-9 bg-gray-200 dark:bg-gray-800 relative overflow-hidden h-48 sm:h-64">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_WDv4A3e7x-0XN9spprBussG26zXt-D4v2A&s" alt="Building AI Agents" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="p-8">
                <div className="uppercase tracking-wide text-sm text-secondary font-semibold">No-Code AI</div>
                <h3 className="mt-2 text-2xl font-bold text-text-light dark:text-text-dark group-hover:text-secondary transition-colors">Building AI Agents (No Code)</h3>
                <p className="mt-3 text-text-muted-light dark:text-text-muted-dark line-clamp-2">Learn to build powerful autonomous AI agents to automate your workflow without writing a single line of code.</p>
                <div className="mt-6 flex items-center justify-end">
                  <a 
                    href="https://drive.google.com/file/d/19dsKFZa7pNgcWJT0IjYrrjW8RLy_sFFB/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary font-medium flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Watch Now <span className="material-symbols-outlined text-sm">play_circle</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Workshops */}
      <section className="py-20 bg-background-light dark:bg-background-dark" id="workshops">
        <motion.div 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <div className="grid md:grid-cols-2 gap-12 items-stretch">
            <motion.div variants={fadeIn} className="bg-surface-light dark:bg-surface-dark rounded-2xl p-8 md:p-10 shadow-xl border border-gray-100 dark:border-gray-700 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 rounded-full blur-2xl -mr-10 -mt-10 transition-all group-hover:bg-yellow-400/20 pointer-events-none"></div>
              <div>
                <div className="h-12 w-12 rounded-lg bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center mb-6 text-yellow-600 dark:text-yellow-400">
                  <span className="material-symbols-outlined">groups</span>
                </div>
                <h3 className="text-3xl font-bold text-text-light dark:text-text-dark mb-4">Workshop Registration Session</h3>
                <p className="text-text-muted-light dark:text-text-muted-dark mb-8">Join our immersive live workshops to gain hands-on experience with industry experts. Limited seats available for upcoming sessions.</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-text-muted-light dark:text-text-muted-dark"><span className="material-symbols-outlined text-green-500 mr-2 text-sm">check_circle</span> Interactive Q&A Sessions</li>
                  <li className="flex items-center text-text-muted-light dark:text-text-muted-dark"><span className="material-symbols-outlined text-green-500 mr-2 text-sm">check_circle</span> Certificate of Completion</li>
                  <li className="flex items-center text-text-muted-light dark:text-text-muted-dark"><span className="material-symbols-outlined text-green-500 mr-2 text-sm">check_circle</span> Networking Opportunities</li>
                </ul>
              </div>
              <a className="inline-flex items-center justify-center w-full px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-accent hover:bg-yellow-500 shadow-sm transition-colors" href="#">
                Register for Next Workshop
              </a>
            </motion.div>
            <motion.div variants={fadeIn} className="bg-surface-light dark:bg-surface-dark rounded-2xl p-8 md:p-10 shadow-xl border border-gray-100 dark:border-gray-700 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/10 rounded-full blur-2xl -mr-10 -mt-10 transition-all group-hover:bg-blue-400/20 pointer-events-none"></div>
              <div>
                <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400">
                  <span className="material-symbols-outlined">school</span>
                </div>
                <h3 className="text-3xl font-bold text-text-light dark:text-text-dark mb-4">Placement Talk</h3>
                <p className="text-text-muted-light dark:text-text-muted-dark mb-8">Any colleges needs placements we provide placements. We bridge the gap between academic talent and industry requirements.</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-text-muted-light dark:text-text-muted-dark"><span className="material-symbols-outlined text-blue-500 mr-2 text-sm">business_center</span> Dedicated Placement Cell</li>
                  <li className="flex items-center text-text-muted-light dark:text-text-muted-dark"><span className="material-symbols-outlined text-blue-500 mr-2 text-sm">business_center</span> Soft Skill Training</li>
                  <li className="flex items-center text-text-muted-light dark:text-text-muted-dark"><span className="material-symbols-outlined text-blue-500 mr-2 text-sm">business_center</span> Mock Interviews</li>
                </ul>
              </div>
              <a 
                className="inline-flex items-center justify-center w-full px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-accent hover:bg-yellow-500 shadow-sm transition-colors" 
                href="https://forms.gle/ypXoyK6kDZ6rabMu5"
                target="_blank"
                rel="noopener noreferrer"
              >
                College Partnership Inquiry
              </a>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white dark:bg-surface-dark border-y border-gray-100 dark:border-gray-800" id="services">
        <motion.div 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-text-light dark:text-text-dark">Our Services</h2>
            <p className="mt-4 text-lg text-text-muted-light dark:text-text-muted-dark">Comprehensive AI solutions tailored for your business needs.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div variants={fadeIn} className="p-8 rounded-2xl bg-background-light dark:bg-background-dark border border-gray-100 dark:border-gray-700 hover:border-primary/50 dark:hover:border-primary/50 transition-colors text-center group">
              <div className="w-16 h-16 mx-auto bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl text-green-600 dark:text-green-400">chat</span>
              </div>
              <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-3">Building Chatbots</h3>
              <p className="text-text-muted-light dark:text-text-muted-dark text-sm">Custom AI-powered chatbots to enhance customer support and user engagement 24/7.</p>
            </motion.div>
            <motion.div variants={fadeIn} className="p-8 rounded-2xl bg-background-light dark:bg-background-dark border border-gray-100 dark:border-gray-700 hover:border-primary/50 dark:hover:border-primary/50 transition-colors text-center group">
              <div className="w-16 h-16 mx-auto bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl text-primary">campaign</span>
              </div>
              <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-3">Social Media Manager</h3>
              <p className="text-text-muted-light dark:text-text-muted-dark text-sm">Data-driven strategies and AI content creation to boost your brand's digital presence.</p>
            </motion.div>
            <motion.div variants={fadeIn} className="p-8 rounded-2xl bg-background-light dark:bg-background-dark border border-gray-100 dark:border-gray-700 hover:border-primary/50 dark:hover:border-primary/50 transition-colors text-center group">
              <div className="w-16 h-16 mx-auto bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl text-purple-600 dark:text-purple-400">smart_toy</span>
              </div>
              <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-3">Building AI Agents</h3>
              <p className="text-text-muted-light dark:text-text-muted-dark text-sm">Sophisticated AI agents designed to automate complex tasks and streamline operations.</p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Contact Form */}
      <ContactForm />

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-800 pb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="h-8 w-8 relative">
                  <img alt="TYC Organisation logo footer" width="60" height="60" loading="lazy" className="h-full object-contain rounded-md" src={LOGO_URL} referrerPolicy="no-referrer" />
                </div>
                <span className="text-2xl font-bold font-display">TYC Innovation</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-sm">
                Empowering the next generation of tech leaders through innovation, education, and opportunity.
              </p>
              <div className="flex space-x-4">
                <a className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white" href="https://www.linkedin.com/company/tyc2021/?viewAsMember=true" target="_blank" rel="noreferrer">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white" href="https://www.instagram.com/tyc_ai_?igsh=MXQ1am1xOXhvMDBpaA==" target="_blank" rel="noreferrer">
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li><a className="text-gray-400 hover:text-white transition-colors" href="#">Home</a></li>
                <li><a className="text-gray-400 hover:text-white transition-colors" href="#classes">Recorded Classes</a></li>
                <li><a className="text-gray-400 hover:text-white transition-colors" href="#workshops">Workshops</a></li>
                <li><a className="text-gray-400 hover:text-white transition-colors" href="#services">Services</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="material-symbols-outlined text-gray-400 mr-3 mt-1 text-sm">mail</span>
                  <a className="text-gray-400 hover:text-primary transition-colors break-all" href="mailto:info.tyc@zohomail.in">info.tyc@zohomail.in</a>
                </li>
                <li className="flex items-start">
                  <span className="material-symbols-outlined text-gray-400 mr-3 mt-1 text-sm">location_on</span>
                  <span className="text-gray-400">India</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 text-center text-gray-500 text-sm">
            &copy; 2023 TYC Innovation Hub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
