import { motion } from "framer-motion";
import {
  MonitorSmartphone,
  LayoutDashboard,
  Smartphone,
} from "lucide-react";

const services = [
  {
    icon: <MonitorSmartphone size={34} />,
    title: "Website Development",
    description:
      "Modern, fast and responsive websites built with React and the latest frontend technologies.",
  },
  {
    icon: <LayoutDashboard size={34} />,
    title: "Dashboard Interfaces",
    description:
      "Professional admin dashboards with clean UI, data visualization and scalable architecture.",
  },
  {
    icon: <Smartphone size={34} />,
    title: "Responsive Design",
    description:
      "Pixel-perfect layouts optimized for desktop, tablet and mobile devices.",
  },
];

function Services() {
  return (
    <section
      id="services"
      className="bg-surface py-28"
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
            Services
          </p>

          <h2 className="text-4xl font-black text-white md:text-5xl">
            What I Can Build For You
          </h2>

          <p className="mt-8 text-lg leading-8 text-text">
            Every project is crafted with performance, scalability and
            maintainability in mind to help businesses establish a strong
            digital presence.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
                duration: 0.5,
              }}
              className="group rounded-3xl border border-white/10 bg-background p-8 transition-all duration-300 hover:-translate-y-3 hover:border-primary"
            >
              <div className="mb-6 inline-flex rounded-2xl bg-primary/10 p-4 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                {service.icon}
              </div>

              <h3 className="mb-4 text-2xl font-bold text-white">
                {service.title}
              </h3>

              <p className="leading-7 text-text">
                {service.description}
              </p>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;