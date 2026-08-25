"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Mail } from "lucide-react";

export default function Contact() {
  const { email } = portfolioData.hero;

  return (
    <section id="contact" className="py-32 px-6 lg:px-12">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-4 flex flex-col items-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-50">
            Let&apos;s build something together
          </h2>
          <div className="h-1 w-12 bg-primary-500 rounded-full mt-4"></div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-zinc-400 text-lg leading-relaxed max-w-xl mx-auto"
        >
          Whether you have a project in mind, need a mobile product builder, or just want to connect, feel free to reach out.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="pt-8"
        >
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-3 bg-zinc-50 text-zinc-950 px-8 py-4 rounded-full font-medium hover:bg-zinc-200 transition-colors text-lg"
          >
            <Mail className="w-5 h-5" />
            <span>Say Hello</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
