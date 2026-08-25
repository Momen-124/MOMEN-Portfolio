"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Skills() {
  const { skills, experience } = portfolioData;

  return (
    <section id="skills" className="py-24 px-6 lg:px-12 bg-zinc-900/30 border-y border-zinc-800/50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Skills */}
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="text-3xl font-bold tracking-tight text-zinc-50">
              Technical Skills
            </h2>
            <div className="h-1 w-12 bg-primary-500 rounded-full"></div>
          </motion.div>

          <div className="space-y-8">
            {skills.map((skillGroup, index) => (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="space-y-4"
              >
                <h3 className="text-lg font-medium text-zinc-300">
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skillGroup.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-zinc-950 border border-zinc-800 text-zinc-400 rounded-full text-sm font-medium hover:border-primary-500/50 hover:text-zinc-50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="text-3xl font-bold tracking-tight text-zinc-50">
              Experience
            </h2>
            <div className="h-1 w-12 bg-primary-500 rounded-full"></div>
          </motion.div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-800 before:to-transparent">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-5 h-5 rounded-full border border-primary-500 bg-zinc-950 text-zinc-500 group-[.is-active]:text-primary-50 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow shrink-0"></div>
                <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.25rem)] p-4 rounded-2xl border border-zinc-800/50 bg-zinc-900/30">
                  <div className="flex flex-col space-y-1">
                    <span className="text-primary-400 font-medium text-sm">{exp.period}</span>
                    <h4 className="text-lg font-bold text-zinc-50">{exp.role}</h4>
                    <span className="text-zinc-400 text-sm font-medium">{exp.company}</span>
                  </div>
                  <p className="text-zinc-400 text-sm mt-3">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}
