import { ArrowDown, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Container from "../../components/common/Container/Container";
function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center overflow-hidden bg-background"
    >
      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[180px]" />

      {/* Floating Shapes */}
      <motion.div
        animate={{ y: [-20, 20, -20] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute left-16 top-40 h-40 w-40 rounded-full border border-white/10"
      />

      <motion.div
        animate={{ y: [20, -20, 20] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute right-20 top-28 h-56 w-56 rotate-45 border border-primary/20"
      />

      <motion.div
        animate={{ y: [-15, 15, -15] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute bottom-24 left-1/3 h-28 w-28 rounded-full bg-white/5"
      />

      <Container className="relative z-10 flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-5 uppercase tracking-[0.4em] text-primary"
        >
          HAY DAR
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl font-black leading-tight text-white md:text-7xl"
        >
          Building Modern Web Experiences
          <br />
          That Clients Remember.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-8 max-w-2xl text-lg leading-8 text-text md:text-xl"
        >
          I design and build premium websites and web applications focused on
          performance, scalability and exceptional user experience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex flex-col gap-5 sm:flex-row"
        >
          <a
            href="#projects"
            className="flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-primary-hover"
          >
            View Projects
            <ArrowRight size={18} />
          </a>

          <a
            href="#contact"
            className="rounded-full border border-white/15 px-8 py-4 text-center font-semibold text-white transition-all duration-300 hover:border-primary hover:bg-primary/10"
          >
            Contact Me
          </a>
        </motion.div>

        <motion.a
          href="#about"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-24 flex flex-col items-center gap-3 text-text transition hover:text-primary"
        >
          <span className="text-sm uppercase tracking-[0.35em]">
            Scroll
          </span>

          <ArrowDown size={22} />
        </motion.a>
      </Container>
    </section>
  );
}

export default Hero;