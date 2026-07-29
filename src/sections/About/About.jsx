import { motion } from "framer-motion";
import { Code2, Layers3, Rocket } from "lucide-react";

const cards = [
  {
    icon: <Code2 size={32} />,
    title: "Clean Code",
    description:
      "I build scalable and maintainable applications using modern development practices.",
  },
  {
    icon: <Layers3 size={32} />,
    title: "Modern UI",
    description:
      "Creating responsive and premium interfaces focused on user experience and performance.",
  },
  {
    icon: <Rocket size={32} />,
    title: "Production Ready",
    description:
      "Every project is optimized, reusable and ready for deployment in real-world environments.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="bg-background py-28"
    >
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 uppercase tracking-[0.35em] text-primary">
            About Me
          </p>

          <h2 className="text-4xl font-black text-white md:text-5xl">
            Turning Ideas Into Premium Digital Experiences
          </h2>

          <p className="mt-8 text-lg leading-8 text-text">
            I specialize in building fast, responsive and visually engaging web
            applications using modern frontend technologies. Every interface is
            designed with attention to detail, performance and long-term
            maintainability.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-3">

          {cards.map((card, index) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .5,
                delay: index * .15,
              }}
              className="rounded-3xl border border-white/10 bg-surface p-8 transition-all duration-300 hover:-translate-y-3 hover:border-primary"
            >
              <div className="mb-6 text-primary">
                {card.icon}
              </div>

              <h3 className="mb-4 text-2xl font-bold text-white">
                {card.title}
              </h3>

              <p className="leading-7 text-text">
                {card.description}
              </p>
            </motion.article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default About;