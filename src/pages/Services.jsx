import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import PageIntro from "../components/PageIntro";
import Reveal from "../components/Reveal";
import { defaultWhatsAppMessage, services, whatsappUrl } from "../data/nurseryData";

export default function Services() {
  return (
    <>
      <PageIntro eyebrow="More than a plant shop" title="Let’s make room for green." description="From a single sunny balcony to a workplace full of life, we can help you plan, choose and care for plants that feel right for your space." />
      <section className="page-shell pb-24 md:pb-32">
        <div className="space-y-12 md:space-y-20">
          {services.map((service, index) => (
            <Reveal key={service.id}>
              <article className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${index % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
                <div className="image-frame aspect-[4/3] overflow-hidden rounded-2xl bg-bg-alt">
                  <img src={service.image} alt={service.title} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="py-2">
                  <p className="eyebrow text-text-muted">Garden service · 0{index + 1}</p>
                  <h2 className="editorial-heading mt-4 text-4xl leading-[1.03] text-text-heading sm:text-5xl">{service.title}</h2>
                  <p className="mt-5 text-sm leading-7 text-text-muted">{service.description}</p>
                  <ul className="mt-5 space-y-3">
                    {service.points.map((point) => <li key={point} className="flex gap-3 text-xs leading-5 text-text-muted"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{point}</li>)}
                  </ul>
                  <a href={whatsappUrl(`Hi Bypass Garden Nursery, I'd like to know more about ${service.title}.`)} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-[0.68rem] font-semibold text-brand-text transition-colors duration-[350ms] hover:opacity-90">
                    Enquire about this service <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-bg-alt py-16 text-center text-text-main">
        <div className="page-shell">
          <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} className="eyebrow text-text-muted">Have another idea?</motion.p>
          <h2 className="editorial-heading mx-auto mt-3 max-w-2xl text-4xl sm:text-5xl">Tell us a little about the space you’re growing.</h2>
          <a href={whatsappUrl(defaultWhatsAppMessage)} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-xs font-semibold text-brand-text">Talk to our team <ArrowUpRight size={15} /></a>
        </div>
      </section>
    </>
  );
}
