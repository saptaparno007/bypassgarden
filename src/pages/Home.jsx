import { ArrowDown, ArrowRight, ArrowUpRight, Building2, Clock3, Leaf, MapPin, Phone, Sprout } from "lucide-react";
import { Link } from "react-router-dom";
import { useLenis } from "lenis/react";
import { motion, useScroll, useTransform } from "motion/react";
import Reveal from "../components/Reveal";
import PlantCard from "../components/PlantCard";
import WorksGallery from "../components/WorksGallery";
import { categories, contactDetails, defaultWhatsAppMessage, plants, services, whatsappUrl } from "../data/nurseryData";

const trustPoints = ["Locally grown & hardened", "Free care guidance", "Balcony & bulk setup", "Open daily 8 AM – 7 PM"];
const storyFeatures = [
  { label: "Expert Horticulturists & Garden Care", icon: Sprout },
  { label: "Residential, Balcony & Commercial Projects", icon: Building2 },
  { label: "Locally Acclimated & Sustainable Plants", icon: Leaf },
];
const revealEase = [0.22, 1, 0.36, 1];

export default function Home() {
  const lenis = useLenis();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 900], [0, 110]);
  const featuredPlants = plants.slice(0, 4);
  return (
    <>
      <section className="relative flex min-h-[90svh] items-end overflow-hidden bg-overlay-hero text-text-hero">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=2200&q=90')", y: heroY }}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-overlay-hero/70 via-overlay-hero/20 to-transparent" />
        <div className="page-shell relative z-10 pb-20 pt-36 sm:pb-24 md:pb-28">
          <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}>
            <p className="eyebrow text-text-hero/80">Local nursery · Kolkata</p>
            <h1 className="editorial-heading mt-5 max-w-3xl text-6xl leading-[0.91] text-accent-luxury sm:text-7xl md:text-[6.6rem]">Bring calm, living<br className="hidden sm:block" /> greenery home.</h1>
            <p className="mt-6 max-w-lg text-sm leading-7 text-text-hero/80 sm:text-base">Good plants, kind advice and a little more green for the way you live.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/plants" className="inline-flex items-center gap-3 rounded-full bg-brand px-6 py-3.5 text-xs font-semibold text-brand-text transition-colors duration-[350ms] hover:opacity-90">
                Explore Plants <ArrowRight size={15} />
              </Link>
              <Link to="/contact" className="rounded-full border border-text-hero/50 px-6 py-3.5 text-xs font-semibold text-text-hero transition-colors duration-[350ms] hover:bg-text-hero/10">Visit Nursery</Link>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-[0.6rem] tracking-[0.18em] text-text-hero/75 md:flex">
          <span>SCROLL TO WANDER</span><ArrowDown size={14} />
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="page-shell grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
          <Reveal amount={0.2} y={20} duration={0.65} ease={revealEase}>
            <p className="eyebrow text-accent">— Our Story</p>
            <h2 className="editorial-heading mt-4 text-5xl font-semibold leading-[1.04] text-text-heading sm:text-6xl">
              Rooted in <em className="italic text-accent">passion</em>, grown with purpose
            </h2>
            <p className="mt-5 text-base italic leading-7 text-text-muted">
              “A garden is not made in a year — nor is a bond between people and nature.”
            </p>
            <div className="mt-5 space-y-4 text-sm leading-7 text-text-muted">
              <p>Bypass Garden Nursery has been breathing life into spaces across Kolkata for over a decade. What began as a humble collection of terracotta pots and local saplings has grown into a trusted neighbourhood nursery and landscape partner for homes, balconies, hospitals, schools, and offices.</p>
              <p>We believe every corner — however compact — deserves a touch of living green. Our team of horticulturists, plant specialists, and garden caretakers works closely with you to turn everyday spaces into calm, thriving sanctuaries.</p>
            </div>
          </Reveal>
          <div className="mt-7 space-y-3">
            {storyFeatures.map(({ label, icon: Icon }, index) => (
              <Reveal key={label} delay={index * 0.08} amount={0.2} y={20} duration={0.65} ease={revealEase}>
                <div className="flex items-center gap-3 text-sm font-medium text-text-heading">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent"><Icon size={18} strokeWidth={1.7} /></span>
                  {label}
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-7" amount={0.2} y={20} duration={0.65} ease={revealEase}>
            <Link to="/about" onClick={() => lenis?.scrollTo(0, { immediate: true })} className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-xs font-semibold text-brand-text transition-colors duration-[350ms] hover:opacity-90">
              Read Full Story <ArrowRight size={15} />
            </Link>
          </Reveal>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <div aria-hidden="true" className="absolute -right-4 -top-4 z-0 h-28 w-28 rounded-full bg-brand/15 sm:-right-6 sm:-top-6 sm:h-36 sm:w-36" />
            <motion.div
              className="relative z-10 aspect-[4/5] overflow-hidden rounded-3xl bg-bg-alt"
              initial={{ scale: 1.04, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease: revealEase }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <img src="/our-story.jpg" alt="Lush plants growing at Bypass Garden Nursery" loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute bottom-5 left-5 rounded-2xl bg-white/85 px-5 py-3 shadow-md backdrop-blur-md">
                <p className="text-sm font-semibold text-text-heading">Trusted by 200+ clients</p>
                <p className="mt-1 text-xs text-text-muted">From Kolkata homes to commercial spaces</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F5F0] py-16 md:py-24">
        <div className="page-shell">
          <Reveal className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div><p className="eyebrow text-text-muted">Find your kind of green</p><h2 className="editorial-heading mt-3 text-5xl text-text-heading sm:text-6xl">Shop by category</h2></div>
            <Link to="/plants" className="inline-flex items-center gap-2 pb-2 text-xs font-semibold text-text-heading">All plants <ArrowUpRight size={15} /></Link>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {categories.map((category, index) => (
              <Reveal key={category.slug} delay={index * 0.06}>
                <Link to={`/plants?category=${category.slug}`} className="group block">
                  <div className="image-frame aspect-[4/5] overflow-hidden rounded-2xl bg-bg-alt">
                    <img src={category.image} alt={category.name} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <h3 className="editorial-heading mt-4 text-xl text-text-heading sm:text-2xl">{category.name}</h3>
                  <p className="mt-1 text-[0.63rem] leading-5 text-text-muted">{category.description}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Nursery highlights" className="border-b border-t border-border-soft">
        <div className="page-shell grid grid-cols-2 gap-y-4 py-6 sm:grid-cols-4 sm:gap-4">
          {trustPoints.map((point) => <p key={point} className="flex items-center justify-center text-center text-[0.62rem] font-medium text-text-muted sm:text-[0.68rem]">{point}</p>)}
        </div>
      </section>

      <div className="bg-[#EEF2EE] [&>section]:!py-16 [&>section]:md:!py-24">
        <WorksGallery />
      </div>

      <section className="bg-bg-alt py-20 md:py-28">
        <div className="page-shell">
          <Reveal className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div><p className="eyebrow text-text-muted">A few favourites</p><h2 className="editorial-heading mt-3 text-5xl text-text-heading sm:text-6xl">Loved around here</h2></div>
            <Link to="/plants" className="inline-flex items-center gap-2 pb-2 text-xs font-semibold text-text-heading">Browse the collection <ArrowUpRight size={15} /></Link>
          </Reveal>
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 md:gap-6">
            {featuredPlants.map((plant) => <PlantCard key={plant.id} plant={plant} />)}
          </div>
        </div>
      </section>

      <section className="section-space page-shell grid items-center gap-10 md:grid-cols-[1fr_0.9fr] md:gap-20">
        <Reveal>
          <div className="image-frame aspect-[4/5] max-h-[690px] overflow-hidden rounded-2xl bg-bg-alt">
            <img src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=85" alt="A sunlit nursery filled with healthy plants" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow text-text-muted">Rooted in Kolkata</p>
          <h2 className="editorial-heading mt-4 max-w-lg text-5xl leading-[1.02] text-text-heading sm:text-6xl">A neighbourhood nursery, growing with you.</h2>
          <p className="mt-6 max-w-lg text-sm leading-7 text-text-muted">We believe bringing a plant home should feel simple. Find greenery that suits your light, your space and your season—with honest advice whenever you need it.</p>
          <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-text-heading">A little about us <ArrowRight size={15} /></Link>
          <div className="mt-12 grid grid-cols-3 gap-3 border-t border-border-soft pt-6">
            {[["150+", "Varieties"], ["10+", "Years growing"], ["2,000+", "Homes greener"]].map(([number, label]) => (
              <div key={label}><p className="editorial-heading text-3xl text-text-heading sm:text-4xl">{number}</p><p className="mt-1 text-[0.58rem] text-text-muted sm:text-[0.65rem]">{label}</p></div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="bg-brand py-16 text-brand-text md:py-20">
        <div className="page-shell grid gap-8 md:grid-cols-[1.05fr_0.95fr] md:items-center">
          <Reveal>
            <p className="eyebrow text-brand-text/70">A greener space, made together</p>
            <h2 className="editorial-heading mt-4 max-w-xl text-5xl leading-[1.02] text-brand-text sm:text-6xl">Setting up a balcony, office, or event?</h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-brand-text/75">Tell us what you have in mind. We’ll help you find a simple way to bring it to life.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-2">
              {["Balcony Makeovers", "Office Plant Supply", "Bulk & Wedding Gifting"].map((label) => <span key={label} className="rounded-full border border-brand-text/30 px-4 py-2.5 text-[0.65rem] text-brand-text/80">{label}</span>)}
            </div>
            <a href={whatsappUrl(defaultWhatsAppMessage)} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-3 rounded-full bg-brand-text px-6 py-3.5 text-xs font-semibold text-text-heading transition-colors duration-[350ms] hover:opacity-90">
              Request Rate List on WhatsApp <ArrowUpRight size={15} />
            </a>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="page-shell grid gap-10 md:grid-cols-[0.75fr_1.25fr] md:items-center">
          <Reveal>
          <p className="eyebrow text-text-muted">Come say hello</p>
          <h2 className="editorial-heading mt-4 text-5xl text-text-heading sm:text-6xl">A little green is close by.</h2>
          <div className="mt-8 space-y-5 text-sm text-text-muted">
            <p className="flex gap-3"><MapPin className="mt-0.5 shrink-0 text-accent" size={17} /><a href={contactDetails.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-text-heading">{contactDetails.address}</a></p>
            <div className="flex items-start gap-3 text-sm"><Phone size={16} className="mt-0.5 shrink-0 text-accent" /><span className="space-y-1"><a className="block hover:text-text-heading" href={`tel:+91${contactDetails.primaryPhone}`}>+91 84820 10939</a><a className="block hover:text-text-heading" href={`tel:+91${contactDetails.secondaryPhone}`}>+91 84204 48384</a></span></div>
            <p className="flex items-center gap-3"><Clock3 size={16} className="text-accent" />{contactDetails.hours}</p>
          </div>
          <a href={contactDetails.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-text-heading">Get Directions <ArrowUpRight size={15} /></a>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl bg-bg-alt">
              <iframe title="Map showing Bypass Garden Nursery in Kolkata" src={contactDetails.mapsEmbedUrl} className="h-[360px] w-full border-0 md:h-[430px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
