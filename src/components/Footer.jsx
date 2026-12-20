import { Link } from "react-router-dom";
import { ArrowUpRight, Leaf } from "lucide-react";
import { contactDetails, defaultWhatsAppMessage, whatsappUrl } from "../data/nurseryData";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      <img src="/footer-bg.png" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div aria-hidden="true" className="absolute inset-0 bg-[#1E2421]/75" />
      <div className="relative z-10 drop-shadow-sm">
        <div className="page-shell grid gap-12 py-12 md:grid-cols-[1.4fr_0.8fr_1fr] md:gap-16 md:py-14">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 text-[#F3EDDD] transition-colors hover:text-[#C9A45C]">
              <Leaf size={21} strokeWidth={1.5} />
              <span className="editorial-heading text-3xl">Bypass Garden</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#C1D2C5]">
              A neighbourhood nursery for everyday greenery, thoughtful garden help and good advice in Kolkata.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a href={whatsappUrl(defaultWhatsAppMessage)} target="_blank" rel="noopener noreferrer" aria-label="Chat with Bypass Garden Nursery on WhatsApp" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F3EDDD]/35 bg-[#1E2421]/30 text-[#F3EDDD] transition hover:bg-[#F3EDDD]/20">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.48-.29z" />
                </svg>
              </a>
              <a href={contactDetails.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Follow Bypass Garden Nursery on Instagram" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F3EDDD]/35 bg-[#1E2421]/30 text-[#F3EDDD] transition hover:bg-[#F3EDDD]/20">
                <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.6" cy="6.6" r=".8" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href={contactDetails.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Follow Bypass Garden Nursery on Facebook" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F3EDDD]/35 bg-[#1E2421]/30 text-[#F3EDDD] transition hover:bg-[#F3EDDD]/20">
                <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v1.9H7v3.1h2.8v8h3.7Z" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h2 className="eyebrow mb-5 text-[#F3EDDD]">Explore</h2>
            <ul className="space-y-3 text-sm text-[#F3EDDD]">
              <li><Link className="transition-colors duration-[350ms] hover:text-[#C9A45C]" to="/plants">Plants & supplies</Link></li>
              <li><Link className="transition-colors duration-[350ms] hover:text-[#C9A45C]" to="/services">Garden services</Link></li>
              <li><Link className="transition-colors duration-[350ms] hover:text-[#C9A45C]" to="/about">Our nursery</Link></li>
              <li><Link className="transition-colors duration-[350ms] hover:text-[#C9A45C]" to="/contact">Visit & contact</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow mb-5 text-[#F3EDDD]">Come by</h2>
            <a className="text-sm leading-6 text-[#F3EDDD] transition-colors hover:text-[#C9A45C]" href={contactDetails.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer">{contactDetails.address}</a>
            <div className="mt-3 space-y-1 text-sm text-[#F3EDDD]">
              <a className="block transition-colors hover:text-[#C9A45C]" href={`tel:+91${contactDetails.primaryPhone}`}>+91 84820 10939</a>
              <a className="block transition-colors hover:text-[#C9A45C]" href={`tel:+91${contactDetails.secondaryPhone}`}>+91 84204 48384</a>
            </div>
            <p className="mt-3 text-sm text-[#C1D2C5]">{contactDetails.hours}</p>
            <a className="mt-4 inline-flex items-center gap-1 text-sm text-[#F3EDDD] transition-colors hover:text-[#C9A45C]" href={whatsappUrl("Hi Bypass Garden Nursery, I would like to plan a visit.")} target="_blank" rel="noopener noreferrer">
              Send us a message <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div className="border-t border-[#F3EDDD]/15">
          <div className="page-shell flex flex-col gap-2 py-5 text-[0.65rem] text-[#C1D2C5] sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Bypass Garden. Growing in Kolkata.</span>
            <span>Made for a little more green at home.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
