"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

export default function Hero() {
  const { name, role, tagline, github, linkedin, email } = portfolioData.hero;

  return (
    <section className="min-h-screen flex flex-col justify-center relative px-6 lg:px-12 py-20 overflow-hidden">
      <div className="max-w-4xl mx-auto w-full space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <h2 className="text-primary-500 font-medium tracking-wide uppercase text-sm">
            {role}
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-zinc-50">
            {name}
          </h1>
          <p className="text-xl md:text-3xl text-zinc-400 max-w-2xl font-light">
            {tagline}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center gap-4 pt-4"
        >
          <Link
            href="#projects"
            className="group flex items-center gap-2 bg-zinc-50 text-zinc-950 px-6 py-3 rounded-full font-medium hover:bg-zinc-200 transition-colors"
          >
            View Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-zinc-900 text-zinc-400 hover:text-zinc-50 hover:bg-zinc-800 transition-colors border border-zinc-800"
          >
            <FaGithub className="w-5 h-5" />
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-zinc-900 text-zinc-400 hover:text-zinc-50 hover:bg-zinc-800 transition-colors border border-zinc-800"
          >
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${email}`}
            className="p-3 rounded-full bg-zinc-900 text-zinc-400 hover:text-zinc-50 hover:bg-zinc-800 transition-colors border border-zinc-800"
          >
            <Mail className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
