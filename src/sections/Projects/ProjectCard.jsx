import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
      }}
      className="group overflow-hidden rounded-3xl border border-white/10 bg-surface transition-all duration-500 hover:-translate-y-3 hover:border-primary hover:shadow-2xl"
    >
      <div className="relative overflow-hidden">

        <img
          src={project.image}
          alt={project.title}
          className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 transition duration-500 group-hover:opacity-100">

          <div className="flex w-full justify-between p-6">

            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-primary p-3 text-white transition hover:bg-primary-hover"
            >
              <ArrowUpRight size={20} />
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 bg-black/30 p-3 text-white backdrop-blur-md transition hover:border-primary"
            >
              <FaGithub size={20} />
            </a>

          </div>

        </div>

      </div>

      <div className="p-8">

        <span className="text-sm uppercase tracking-[0.3em] text-primary">
          {project.category}
        </span>

        <h3 className="mt-4 text-3xl font-bold text-white">
          {project.title}
        </h3>

        <p className="mt-5 leading-7 text-text">
          {project.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">

          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-background px-4 py-2 text-sm text-text transition duration-300 hover:border-primary hover:text-white"
            >
              {tech}
            </span>
          ))}

        </div>
<div className="mt-8">
  <a
    href={project.live}
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center gap-2 font-semibold text-primary transition hover:gap-4"
  >
    View Project
    <ArrowUpRight size={18} />
  </a>
</div>
      </div>
    </motion.article>
  );
}

export default ProjectCard;