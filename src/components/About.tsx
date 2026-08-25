"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function About() {
  const { summary } = portfolioData.about;

  return (
    <section id="about" className="py-24 px-6 lg:px-12 bg-zinc-900/30 border-y border-zinc-800/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold tracking-tight text-zinc-50">
            About Me
          </h2>
          <div className="h-1 w-12 bg-primary-500 rounded-full"></div>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-3xl">
            {summary}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
