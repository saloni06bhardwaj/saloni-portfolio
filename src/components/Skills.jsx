import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { SiDocker, SiKubernetes, SiJenkins, SiPython, SiJavascript, SiReact, SiNodedotjs, SiGit, SiLinux, SiMongodb, SiCplusplus, SiTerraform, SiNginx, SiGnubash } from 'react-icons/si';
import { FaCloud, FaTerminal } from 'react-icons/fa';
import { content } from '../data/content';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillIcons = {
    Docker: SiDocker,
    Kubernetes: SiKubernetes,
    Jenkins: SiJenkins,
    'AWS EC2': FaCloud,
    'AWS S3': FaCloud,
    'AWS Lambda': FaCloud,
    'Cloud Architecture': FaCloud,
    Terraform: SiTerraform,
    'CI/CD': SiJenkins,
    Python: SiPython,
    JavaScript: SiJavascript,
    'C++': SiCplusplus,
    React: SiReact,
    'Node.js': SiNodedotjs,
    Git: SiGit,
    Linux: SiLinux,
    MongoDB: SiMongodb,
    Bash: FaTerminal,
    Nginx: SiNginx,
  };

  const skillCategories = [
    { title: 'DevOps Tools', skills: content.skills.devops, color: 'from-primary to-cyan-400' },
    { title: 'Cloud', skills: content.skills.cloud, color: 'from-secondary to-purple-400' },
    { title: 'Programming', skills: content.skills.programming, color: 'from-accent to-green-400' },
    { title: 'Tools & Tech', skills: content.skills.tools, color: 'from-orange-500 to-red-400' },
  ];

  return (
    <section id="skills" className="py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-4xl md:text-5xl font-bold">
              <span className="text-primary font-mono text-2xl">02.</span>{' '}
              <span className="gradient-text">Skills & Technologies</span>
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                initial={{ opacity: 0, x: catIndex % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: catIndex * 0.1, duration: 0.6 }}
                className="glass p-6 rounded-2xl"
              >
                <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                  {category.title}
                </h3>
                <div className="space-y-4">
                  {category.skills.map((skill, index) => {
                    const Icon = skillIcons[skill];
                    return (
                      <motion.div
                        key={index}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: '100%' } : {}}
                        transition={{ delay: catIndex * 0.1 + index * 0.1, duration: 0.8 }}
                        className="flex items-center gap-3"
                      >
                        {Icon && <Icon className="text-2xl text-primary" />}
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <span className="text-gray-300 font-medium">{skill}</span>
                          </div>
                          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={isInView ? { width: `${85 + Math.random() * 15}%` } : {}}
                              transition={{ delay: catIndex * 0.1 + index * 0.1, duration: 1 }}
                              className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                            ></motion.div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
