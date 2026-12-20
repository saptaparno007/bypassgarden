import { ArrowUpRight } from "lucide-react";
import PageIntro from "../components/PageIntro";
import Reveal from "../components/Reveal";
import WorksGallery from "../components/WorksGallery";
import { galleryImages, whatsappUrl } from "../data/nurseryData";

export default function About() {
  return (
    <>
      <PageIntro eyebrow="A little about us" title="Growing good things, close to home." description="Bypass Garden is a neighbourhood nursery for people who love the feeling of a greener home—even if they’re just getting started." />
      <section className="page-shell grid gap-10 pb-20 md:grid-cols-[0.85fr_1.15fr] md:gap-24 md:pb-28">
        <Reveal>
          <p className="eyebrow text-text-muted">Our way of growing</p>
          <h2 className="editorial-heading mt-4 text-4xl leading-tight text-text-heading sm:text-5xl">Healthy roots. Honest advice. Room to grow.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="space-y-5 text-sm leading-7 text-text-muted">
            <p>We’ve always felt that plants make a home more human. Our nursery brings together dependable favourites and seasonal discoveries, with a friendly hand to help you choose what will thrive where you live.</p>
            <p>Kolkata’s warm, humid seasons have their own rhythm. We look for hardy, healthy plants that are acclimatized to local conditions, and we’ll always share practical care tips—not complicated rules.</p>
            <p>Whether this is your first pothos or the start of a terrace garden, we’re glad to help you find your next green thing.</p>
          </div>
          <a href={whatsappUrl("Hi Bypass Garden Nursery, I'd love some advice choosing plants for my home.")} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-text-heading">Ask us anything <ArrowUpRight size={14} /></a>
        </Reveal>
      </section>
      <section className="border-y border-border-soft bg-bg-alt">
        <div className="page-shell grid grid-cols-3 gap-4 py-9 md:py-12">
          {[["150+", "Plant varieties"], ["10+", "Years of growing"], ["2,000+", "Homes made greener"]].map(([value, label]) => (
            <div key={label} className="text-center"><p className="editorial-heading text-4xl text-text-heading md:text-5xl">{value}</p><p className="mt-2 text-[0.6rem] text-text-muted sm:text-xs">{label}</p></div>
          ))}
        </div>
      </section>
      <WorksGallery />
      <section className="page-shell section-space">
        <Reveal className="mb-8 md:mb-10">
          <p className="eyebrow text-text-muted">A peek around the nursery</p>
          <h2 className="editorial-heading mt-3 text-5xl text-text-heading sm:text-6xl">Little moments, growing.</h2>
        </Reveal>
        <div className="columns-2 gap-4 md:columns-3 md:gap-5">
          {galleryImages.map((image, index) => (
            <Reveal key={image.src} delay={index * 0.04} className="mb-4 break-inside-avoid md:mb-5">
              <div className={`image-frame overflow-hidden rounded-2xl bg-bg-alt ${image.tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                <img src={image.src} alt={image.alt} loading="lazy" className="h-full w-full object-cover" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
