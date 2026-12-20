import { ArrowUpRight, Droplets, Sun } from "lucide-react";
import { motion } from "motion/react";
import { whatsappUrl } from "../data/nurseryData";

export default function PlantCard({ plant }) {
  return (
    <motion.article layout className="group min-w-0">
      <div className="image-frame relative aspect-[4/5] overflow-hidden rounded-2xl bg-bg-alt">
        <img src={plant.image} alt={plant.name} loading="lazy" className="h-full w-full object-cover" />
        {plant.badge && <span className="absolute left-3 top-3 rounded-full bg-badge px-3 py-1.5 text-[0.59rem] font-semibold tracking-wide text-brand-text">{plant.badge}</span>}
      </div>
      <div className="pt-4">
        <h3 className="editorial-heading text-[1.45rem] leading-tight">{plant.name}</h3>
        <p className="mt-1 text-[0.68rem] text-text-muted">{plant.size}</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.61rem] text-text-muted">
          <span className="inline-flex items-center gap-1"><Sun size={13} strokeWidth={1.6} />{plant.light}</span>
          <span className="inline-flex items-center gap-1"><Droplets size={13} strokeWidth={1.6} />{plant.water}</span>
        </div>
        <a
          href={whatsappUrl(`Hi Bypass Garden Nursery, I am interested in ${plant.name}. Is it available?`)}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link mt-4 flex w-full items-center justify-between rounded-full border border-border-soft px-4 py-3 text-[0.66rem] font-semibold transition-colors duration-[350ms] hover:border-brand hover:bg-brand hover:text-brand-text"
        >
          Enquire on WhatsApp
          <ArrowUpRight size={15} className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </a>
      </div>
    </motion.article>
  );
}
