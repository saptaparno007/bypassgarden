import { motion } from "motion/react";
import Reveal from "./Reveal";

const revealEase = [0.22, 1, 0.36, 1];

const projects = [
  {
    image: "/works/work-1.jpg",
    title: "Terrace Sanctuary — Location 1",
    caption: "A rooftop retreat designed for quiet mornings.",
  },
  {
    image: "/works/work-2.jpg",
    title: "Courtyard Greenery — Location 2",
    caption: "Layered planting for a welcoming shared courtyard.",
  },
  {
    image: "/works/work-3.jpg",
    title: "Indoor Office Styling — Location 3",
    caption: "A refreshing green rhythm for a modern workspace.",
  },
  {
    image: "/works/work-4.jpg",
    title: "Balcony Garden — Location 4",
    caption: "Compact planters selected for local light and weather.",
  },
];

export default function WorksGallery() {
  return (
    <section className="section-space page-shell">
      <Reveal className="mb-9 max-w-3xl" amount={0.2} y={20} duration={0.65} ease={revealEase}>
        <p className="eyebrow text-text-muted">— Our Works</p>
        <h2 className="editorial-heading mt-3 text-5xl text-text-heading sm:text-6xl">Spaces we've brought to life</h2>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-text-muted">
          From sunlit balconies to lush courtyard gardens and office corners, every project is planted to thrive in local weather.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.image} delay={index * 0.08} amount={0.2} y={20} duration={0.65} ease={revealEase}>
            <article className="group">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-bg-alt">
                <motion.div
                  className="h-full w-full"
                  initial={{ scale: 1.04, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.65, ease: revealEase }}
                  viewport={{ once: true, amount: 0.2 }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>
              </div>
              <h3 className="editorial-heading mt-4 text-2xl text-text-heading">{project.title}</h3>
              <p className="mt-1 text-sm leading-6 text-text-muted">{project.caption}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
