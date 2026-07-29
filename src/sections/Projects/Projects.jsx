import { motion } from "framer-motion";
import projects from "../../data/projects";
import ProjectCard from "./ProjectCard";

function Projects() {
  return (
    <section
      id="projects"
      className="bg-background py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <p className="mb-4 uppercase tracking-[0.35em] text-primary">
            Featured Projects
          </p>

          <h2 className="text-4xl font-black text-white md:text-5xl">
            Some of My Recent Work
          </h2>

          <p className="mt-8 text-lg leading-8 text-text">
            A selection of projects that demonstrate my approach to modern UI,
            performance and scalable frontend development.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;