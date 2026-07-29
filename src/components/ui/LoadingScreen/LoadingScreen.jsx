import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-background"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            transition={{
              duration: 0.6,
            }}
            className="flex flex-col items-center"
          >
            <h1 className="text-5xl font-black tracking-[0.35em] text-white">
              HAYOU
            </h1>

            <motion.div
              animate={{
                width: ["0%", "100%"],
              }}
              transition={{
                duration: 1.2,
                ease: "easeInOut",
              }}
              className="mt-6 h-1 rounded-full bg-primary"
              style={{
                maxWidth: "220px",
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LoadingScreen;