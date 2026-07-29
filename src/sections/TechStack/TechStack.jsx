import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
} from "react-icons/fa";

import { SiVite, SiTailwindcss, SiFirebase } from "react-icons/si";

const technologies = [
  { icon: <FaReact />, name: "React" },
  { icon: <SiVite />, name: "Vite" },
  { icon: <FaJs />, name: "JavaScript" },
  { icon: <FaHtml5 />, name: "HTML5" },
  { icon: <FaCss3Alt />, name: "CSS3" },
  { icon: <SiTailwindcss />, name: "Tailwind" },
  { icon: <SiFirebase />, name: "Firebase" },
  { icon: <FaGitAlt />, name: "Git" },
];

function TechStack() {
  return (
    <section className="border-y border-white/10 bg-surface/40 py-12">
      <div className="mx-auto max-w-7xl px-6">

        <p className="mb-10 text-center text-sm uppercase tracking-[0.35em] text-text">
          Technologies I Use
        </p>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="group flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-primary hover:bg-white/10"
            >
              <div className="text-4xl text-primary transition-transform duration-300 group-hover:scale-110">
                {tech.icon}
              </div>

              <span className="mt-4 text-sm text-text">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default TechStack;