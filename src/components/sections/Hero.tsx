"use client";

import { motion } from "framer-motion";
import Container from "@/src/components/ui/Container";
import Button from "@/src/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[20%] top-[30%] h-[500px] w-[500px] rounded-full bg-primary/40 blur-[140px]" />
        <div className="absolute right-[15%] top-[40%] h-[400px] w-[400px] rounded-full bg-accent/30 blur-[120px]" />
      </div>

      <Container>
        <div className="flex min-h-screen items-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10"
          >
            <h1 className="text-6xl font-extrabold tracking-tight md:text-7xl">
              Hi, I’m{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Esha
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-gray-400">
              Frontend Engineer building scalable, animated, AI-powered web
              experiences with React and Next.js.
            </p>

            <div className="mt-10 flex gap-6">
              <Button variant="primary">View Projects</Button>
              <Button variant="outline">Contact Me</Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
