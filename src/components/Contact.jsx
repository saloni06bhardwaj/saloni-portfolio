import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiMail, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';
import { content } from '../data/content';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-4xl md:text-5xl font-bold">
              <span className="text-primary font-mono text-2xl">05.</span>{' '}
              <span className="gradient-text">Get In Touch</span>
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Side - CTA */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="glass p-8 rounded-3xl flex flex-col justify-center"
            >
              <p className="text-3xl font-bold mb-4 gradient-text">
                {content.contact.cta}
              </p>
              <p className="text-gray-400 mb-6">
                I'm currently open to DevOps, Cloud Engineering, and Full-Stack opportunities. 
                Whether you have a project in mind or just want to connect, feel free to reach out!
              </p>

              <a
                href={`mailto:${content.contact.email}`}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-lg font-semibold hover:shadow-2xl hover:shadow-primary/50 transition-all hover:scale-105"
              >
                <FiSend size={20} />
                Say Hello
              </a>
            </motion.div>

            {/* Right Side - Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="space-y-4"
            >
              <a
                href={`mailto:${content.contact.email}`}
                className="glass p-6 rounded-2xl flex items-center gap-4 hover:bg-primary/10 transition-all group"
              >
                <div className="p-4 bg-gradient-to-br from-primary to-secondary rounded-lg group-hover:scale-110 transition-transform">
                  <FiMail size={24} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <p className="text-white font-semibold">{content.contact.email}</p>
                </div>
              </a>

              <a
                href={content.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass p-6 rounded-2xl flex items-center gap-4 hover:bg-primary/10 transition-all group"
              >
                <div className="p-4 bg-gradient-to-br from-primary to-secondary rounded-lg group-hover:scale-110 transition-transform">
                  <FiGithub size={24} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">GitHub</p>
                  <p className="text-white font-semibold">@salonibhardwaj</p>
                </div>
              </a>

              <a
                href={content.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass p-6 rounded-2xl flex items-center gap-4 hover:bg-primary/10 transition-all group"
              >
                <div className="p-4 bg-gradient-to-br from-primary to-secondary rounded-lg group-hover:scale-110 transition-transform">
                  <FiLinkedin size={24} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">LinkedIn</p>
                  <p className="text-white font-semibold">Saloni Bhardwaj</p>
                </div>
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="mt-20 text-center text-gray-500 text-sm"
      >
        <p>Designed & Built by Saloni Bhardwaj</p>
        <p className="mt-2 font-mono">© 2024 • Crafted with React & Tailwind CSS</p>
      </motion.footer>
    </section>
  );
};

export default Contact;
