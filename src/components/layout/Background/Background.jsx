import { motion } from "framer-motion";

function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">

      <motion.div
        animate={{
          x: [0, 120, -80, 0],
          y: [0, -80, 100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-10 top-20 h-96 w-96 rounded-full bg-primary/20 blur-[120px]"
      />

      <motion.div
        animate={{
          x: [0, -120, 60, 0],
          y: [0, 100, -100, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-10 right-10 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[160px]"
      />

    </div>
  );
}

export default Background;