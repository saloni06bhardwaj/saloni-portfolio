import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { content } from '../data/content';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-4xl md:text-5xl font-bold">
              <span className="text-primary font-mono text-2xl">01.</span>{' '}
              <span className="gradient-text">{content.about.title}</span>
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex justify-center items-start"
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <div className="relative glass p-2 rounded-2xl">
                  <img
                    src="/profile.png"
                    alt="Saloni Bhardwaj"
                    className="w-full h-auto rounded-xl object-cover aspect-square mt-8"
                    style={{ objectPosition: 'center 20%' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              </div>
            </motion.div>

            {/* Story */}
            <div className="md:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="glass p-8 rounded-2xl"
              >
                <p className="text-gray-300 text-lg leading-relaxed">
                  {content.about.story}
                </p>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
              >
                {[
                  { label: 'Projects', value: '15+' },
                  { label: 'Technologies', value: '20+' },
                  { label: 'Deployments', value: '50+' },
                  { label: 'Uptime', value: '99.9%' },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="glass p-4 rounded-lg border-l-4 border-primary hover:scale-105 transition-transform"
                  >
                    <p className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</p>
                    <p className="text-gray-400 text-xs md:text-sm mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
