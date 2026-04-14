import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight } from 'react-icons/fi';
import { content } from '../data/content';

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = content.hero.tagline;

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center relative overflow-hidden px-4 pt-32 md:pt-20">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(14, 165, 233, 0.03) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(14, 165, 233, 0.03) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
        <div className="absolute w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-[500px] h-[500px] bg-secondary/20 rounded-full blur-3xl top-1/2 -right-48 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute w-[300px] h-[300px] bg-accent/10 rounded-full blur-3xl bottom-20 left-1/3 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-4xl md:text-6xl font-bold mt-6 mb-4"
            >
              Hi, I'm <br />
              <span className="gradient-text">{content.hero.name}</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-xl md:text-2xl font-semibold text-gray-300 mb-6"
            >
              {content.hero.role}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mb-6"
            >
              <p className="text-base md:text-lg font-mono text-accent min-h-[28px]">
                {text}<span className="animate-pulse">|</span>
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-gray-400 text-base mb-8 max-w-xl"
            >
              {content.hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex gap-4 flex-wrap"
            >
              <a
                href="#contact"
                className="px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all flex items-center gap-2 hover:scale-105 group"
              >
                Let's Connect
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#projects"
                className="px-8 py-4 glass rounded-lg font-semibold hover:bg-white/10 transition-all flex items-center gap-2 border border-primary/30"
              >
                View Projects
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="flex gap-4 mt-8"
            >
              <a
                href={content.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass rounded-lg hover:bg-primary/20 transition-all hover:scale-110 group"
              >
                <FiGithub size={20} className="group-hover:text-primary transition-colors" />
              </a>
              <a
                href={content.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass rounded-lg hover:bg-primary/20 transition-all hover:scale-110 group"
              >
                <FiLinkedin size={20} className="group-hover:text-primary transition-colors" />
              </a>
              <a
                href={`mailto:${content.contact.email}`}
                className="p-3 glass rounded-lg hover:bg-primary/20 transition-all hover:scale-110 group"
              >
                <FiMail size={20} className="group-hover:text-primary transition-colors" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Side - Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="hidden md:block relative"
          >
            <div className="relative">
              {/* Floating Code Card */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="glass p-6 rounded-2xl font-mono text-sm mb-6"
              >
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="space-y-2 text-gray-300">
                  <p><span className="text-secondary">const</span> <span className="text-accent">skills</span> = [</p>
                  <p className="pl-4"><span className="text-primary">"Docker"</span>,</p>
                  <p className="pl-4"><span className="text-primary">"Kubernetes"</span>,</p>
                  <p className="pl-4"><span className="text-primary">"AWS"</span>,</p>
                  <p className="pl-4"><span className="text-primary">"CI/CD"</span></p>
                  <p>];</p>
                </div>
              </motion.div>

              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="glass p-4 rounded-xl border-l-4 border-primary"
                >
                  <p className="text-3xl font-bold gradient-text">15+</p>
                  <p className="text-gray-400 text-sm">Projects</p>
                </motion.div>
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="glass p-4 rounded-xl border-l-4 border-secondary"
                >
                  <p className="text-3xl font-bold gradient-text">99.9%</p>
                  <p className="text-gray-400 text-sm">Uptime</p>
                </motion.div>
              </div>

              {/* Decorative Elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-10 -right-10 w-20 h-20 border-2 border-primary/30 rounded-lg"
              ></motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-10 -left-10 w-16 h-16 border-2 border-secondary/30 rounded-full"
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
