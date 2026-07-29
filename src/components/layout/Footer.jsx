import { FaGithub, FaLinkedin } from "react-icons/fa";
import personal from "../../data/personal";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-background">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 py-10 md:flex-row">

        <div>
          <h3 className="text-2xl font-bold text-white">
            {personal.name}
          </h3>

          <p className="mt-2 text-sm text-text">
            {personal.title}
          </p>
        </div>

        <div className="flex gap-5">

          <a
            href={personal.socials.github}
            target="_blank"
            rel="noreferrer"
            className="text-2xl text-text transition hover:text-primary"
          >
            <FaGithub />
          </a>

          <a
            href={personal.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-2xl text-text transition hover:text-primary"
          >
            <FaLinkedin />
          </a>

        </div>

        <p className="text-sm text-text">
          © {year} {personal.name}. All rights reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;