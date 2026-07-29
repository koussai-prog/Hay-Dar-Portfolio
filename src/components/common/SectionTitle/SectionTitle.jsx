import { motion } from "framer-motion";

function SectionTitle({
  subtitle,
  title,
  description,
  center = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-16 ${
        center ? "text-center" : "text-left"
      }`}
    >
      {subtitle && (
        <span className="mb-3 inline-block font-semibold uppercase tracking-[0.3em] text-primary">
          {subtitle}
        </span>
      )}

      <h2 className="text-4xl font-black text-white md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-6 max-w-3xl leading-8 text-text">
          {description}
        </p>
      )}
    </motion.div>
  );
}

export default SectionTitle;