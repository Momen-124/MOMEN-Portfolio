"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { FaGithub, FaGooglePlay } from "react-icons/fa6";
import Image from "next/image";

export default function Projects() {
  const { featured, other } = portfolioData.projects;

  return (
    <section id="projects" className="py-32 px-6 lg:px-12 relative z-10">
      <div className="max-w-6xl mx-auto space-y-32">
        {/* Featured Projects */}
        <div className="space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-50">
              Featured Work
            </h2>
            <div className="h-1 w-12 bg-primary-500 rounded-full"></div>
          </motion.div>

          <div className="grid gap-12">
            {featured.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-zinc-900/40 p-8 rounded-3xl border border-zinc-800/80 hover:bg-zinc-900/60 hover:border-zinc-700/80 transition-all shadow-xl shadow-black/20"
              >
                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-2">
                    <span className="text-primary-500 text-sm font-medium tracking-wide uppercase">
                      {project.type}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-zinc-50">
                      {project.name}
                    </h3>
                  </div>
                  
                  <p className="text-zinc-400 text-lg leading-relaxed">
                    {project.shortDescription}
                  </p>

                  <div className="space-y-2">
                    <span className="text-sm text-zinc-500 font-medium">{project.role}</span>
                  </div>

                  <ul className="flex flex-wrap gap-2 pt-2">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="px-3 py-1 bg-zinc-950/50 text-primary-200 rounded-full text-xs font-medium border border-primary-900/30"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-4 pt-4">
                    {project.links?.googlePlay && (
                      <a
                        href={project.links.googlePlay}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 bg-zinc-900 text-zinc-300 hover:text-zinc-50 hover:bg-zinc-800 border border-zinc-700 transition-colors rounded-full font-medium text-sm"
                      >
                        <FaGooglePlay className="w-4 h-4" />
                        <span>Google Play</span>
                      </a>
                    )}
                    {(project.links as Record<string, string>)?.github && (
                      <a
                        href={(project.links as Record<string, string>).github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-zinc-400 hover:text-zinc-50 transition-colors p-2"
                      >
                        <FaGithub className="w-5 h-5" />
                        <span className="sr-only">Source Code</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5 w-full h-full min-h-[300px] rounded-2xl bg-zinc-950/50 border border-zinc-800/50 overflow-hidden relative flex items-center justify-center shadow-inner p-4">
                  {(project as any).image ? (
                    <Image
                      src={(project as any).image}
                      alt={`${project.name} mockup`}
                      fill
                      className="object-contain p-4 drop-shadow-2xl"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  ) : (
                    <span className="text-zinc-600 font-medium text-sm">Image Placeholder</span>
                  )}
                   <div className="absolute top-4 right-4 bg-zinc-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-zinc-300 border border-zinc-700 shadow-sm z-10">
                     {project.status}
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Other Projects */}
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="text-3xl font-bold tracking-tight text-zinc-50">
              Other Notable Projects
            </h2>
            <div className="h-1 w-12 bg-primary-500 rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {other.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:bg-zinc-900/60 hover:border-zinc-700/80 transition-all space-y-6 flex flex-col h-full shadow-lg shadow-black/10"
              >
                {(project as any).image && (
                  <div className="w-full h-48 sm:h-56 rounded-xl bg-zinc-950/50 border border-zinc-800/50 overflow-hidden relative flex items-center justify-center shadow-inner mb-2">
                    <Image
                      src={(project as any).image}
                      alt={`${project.name} mockup`}
                      fill
                      className="object-contain p-2 drop-shadow-xl"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                )}
                <div className="flex-1 space-y-4">
                  <span className="text-xs text-primary-500 uppercase tracking-wider font-semibold">{project.type}</span>
                  <h3 className="text-2xl font-bold text-zinc-50">{project.name}</h3>
                  <p className="text-zinc-400 text-base leading-relaxed">{project.shortDescription}</p>
                  
                  <div className="pt-2">
                    <span className="text-sm text-zinc-500 font-medium">{project.role}</span>
                  </div>
                </div>
                
                <div className="space-y-6 mt-auto">
                  <ul className="flex flex-wrap gap-2 pt-4 border-t border-zinc-800/50">
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="text-xs font-medium text-zinc-400 bg-zinc-950/50 px-2.5 py-1 rounded-md border border-zinc-800"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                    
                  <div className="flex flex-wrap items-center gap-3">
                    {project.links?.googlePlay && (
                        <a
                          href={project.links.googlePlay}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-zinc-950 text-zinc-300 hover:text-zinc-50 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 transition-colors rounded-full font-medium text-xs ml-auto"
                        >
                          <FaGooglePlay className="w-3 h-3" />
                          <span>Google Play</span>
                        </a>
                      )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
