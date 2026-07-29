import { motion } from "framer-motion";
import { Mail, MapPin, BadgeCheck } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import personal from "../../data/personal";
import { useState } from "react";
import { sendEmail } from "../../services/email";
function Contact() {
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  message: "",
});

const [loading, setLoading] = useState(false);
const [status, setStatus] = useState("");

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !formData.name.trim() ||
    !formData.email.trim() ||
    !formData.message.trim()
  ) {
    setStatus("Please fill in all fields.");
    return;
  }

  try {
    setLoading(true);
    setStatus("");

    await sendEmail(formData);

    setStatus("Message sent successfully!");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  } catch (error) {
  console.error("EmailJS Error:", error);

  setStatus(
    `${error?.text || error?.message || "Something went wrong"}`
  );
}finally {
    setLoading(false);
  }
};
  return (
    <section
      id="contact"
      className="bg-surface py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
        >

          <p className="mb-4 uppercase tracking-[0.35em] text-primary">
            Contact
          </p>

          <h2 className="text-5xl font-black text-white">
            Let's Build Something Great Together.
          </h2>

          <p className="mt-8 max-w-xl leading-8 text-text">
            {personal.description}
          </p>

          <div className="mt-12 space-y-6">

            <div className="flex items-center gap-4">

              <Mail
                size={22}
                className="text-primary"
              />

              <span className="text-text">
                {personal.email}
              </span>

            </div>

            <div className="flex items-center gap-4">

              <MapPin
                size={22}
                className="text-primary"
              />

              <span className="text-text">
                {personal.location}
              </span>

            </div>

            <div className="flex items-center gap-4">

              <BadgeCheck
                size={22}
                className="text-primary"
              />

              <span className="text-text">
                {personal.status}
              </span>

            </div>

          </div>

          <div className="mt-10 flex gap-5">

            <a
              href={personal.socials.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/10 p-4 text-2xl text-white transition hover:border-primary hover:text-primary"
            >
              <FaGithub />
            </a>

            <a
              href={personal.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/10 p-4 text-2xl text-white transition hover:border-primary hover:text-primary"
            >
              <FaLinkedin />
            </a>

          </div>

        </motion.div>

        {/* Right */}

        <motion.form
         onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="rounded-3xl border border-white/10 bg-background p-8"
        >

          <h3 className="mb-8 text-3xl font-bold text-white">
            Send a Message
          </h3>

          <div className="space-y-6">

         <input
  type="text"
  name="name"
  value={formData.name}
  onChange={handleChange}
  placeholder="Your Name"
  className="w-full rounded-xl border border-white/10 bg-surface px-5 py-4 text-white outline-none transition focus:border-primary"
/>

            <input
  type="email"
  name="email"
  value={formData.email}
  onChange={handleChange}
  placeholder="Email Address"
  className="w-full rounded-xl border border-white/10 bg-surface px-5 py-4 text-white outline-none transition focus:border-primary"
/>

           <textarea
  rows="6"
  name="message"
  value={formData.message}
  onChange={handleChange}
  placeholder="Your Message"
  className="w-full resize-none rounded-xl border border-white/10 bg-surface px-5 py-4 text-white outline-none transition focus:border-primary"
/>
            <button
              type="submit"
disabled={loading}
              className="w-full rounded-xl bg-primary py-4 font-semibold text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
            {status && (
  <p
    className={`text-sm ${
      status.includes("successfully")
        ? "text-green-400"
        : "text-red-400"
    }`}
  >
    {status}
  </p>
)}

          </div>

        </motion.form>

      </div>
    </section>
  );
}

export default Contact;