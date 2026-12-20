import { useState } from "react";
import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageIntro from "../components/PageIntro";
import { contactDetails, defaultWhatsAppMessage, whatsappUrl } from "../data/nurseryData";

export default function Contact() {
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus({ type: "info", message: "Your details are valid. To send enquiries from this site, add a Web3Forms access key as VITE_WEB3FORMS_ACCESS_KEY." });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "", message: "" });
    try {
      const formData = new FormData(form);
      formData.set("access_key", accessKey);
      formData.set("subject", "New enquiry from Bypass Garden website");
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "The form could not be sent.");
      setStatus({ type: "success", message: "Thank you for getting in touch. Your enquiry has been sent." });
      form.reset();
    } catch (error) {
      setStatus({ type: "error", message: error instanceof Error ? error.message : "Something went wrong. Please try WhatsApp instead." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageIntro eyebrow="We’d love to hear from you" title="Drop by. Call. Say hello." description="Need help choosing a plant, planning a visit or discussing a garden project? Reach out—we’re happy to help." />
      <section className="page-shell grid gap-14 pb-24 md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:pb-32">
        <div>
          <div className="space-y-7">
            <div className="flex gap-4 text-sm text-text-muted"><Phone className="mt-0.5 shrink-0 text-accent" size={18} /><span><span className="mb-1 block text-[0.62rem] font-semibold uppercase tracking-wider text-text-muted">Phone</span><a className="block hover:text-text-heading" href={`tel:+91${contactDetails.primaryPhone}`}>+91 84820 10939</a><a className="block hover:text-text-heading" href={`tel:+91${contactDetails.secondaryPhone}`}>+91 84204 48384</a></span></div>
            <a href={whatsappUrl(defaultWhatsAppMessage)} target="_blank" rel="noopener noreferrer" className="flex gap-4 text-sm text-text-muted hover:text-text-heading"><MessageCircle className="mt-0.5 shrink-0 text-accent" size={18} /><span><span className="mb-1 block text-[0.62rem] font-semibold uppercase tracking-wider text-text-muted">WhatsApp</span>Chat with the nursery</span></a>
            <a href={`mailto:${contactDetails.email}`} className="flex gap-4 text-sm text-text-muted hover:text-text-heading"><Mail className="mt-0.5 shrink-0 text-accent" size={18} /><span><span className="mb-1 block text-[0.62rem] font-semibold uppercase tracking-wider text-text-muted">Email</span>{contactDetails.email}</span></a>
            <div className="flex gap-4 text-sm text-text-muted"><Clock3 className="mt-0.5 shrink-0 text-accent" size={18} /><span><span className="mb-1 block text-[0.62rem] font-semibold uppercase tracking-wider text-text-muted">Opening hours</span>{contactDetails.hours}</span></div>
            <div className="flex gap-4 text-sm leading-6 text-text-muted"><MapPin className="mt-0.5 shrink-0 text-accent" size={18} /><span><span className="mb-1 block text-[0.62rem] font-semibold uppercase tracking-wider text-text-muted">Find us</span><a href={contactDetails.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-text-heading">{contactDetails.address}</a></span></div>
          </div>
          <a href={contactDetails.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-text-heading">Get Directions <ArrowUpRight size={14} /></a>
        </div>

        <div className="rounded-2xl bg-surface p-6 sm:p-9">
          <p className="eyebrow text-text-muted">Send an enquiry</p>
          <h2 className="editorial-heading mt-3 text-4xl text-text-heading">What are you growing?</h2>
          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-[0.66rem] font-medium text-text-muted">Your name
                <input required name="name" autoComplete="name" className="mt-2 w-full border-b border-border-soft bg-transparent py-2.5 text-sm text-text-main outline-none transition-colors duration-[350ms] focus:border-accent" />
              </label>
              <label className="block text-[0.66rem] font-medium text-text-muted">Email address
                <input required type="email" name="email" autoComplete="email" className="mt-2 w-full border-b border-border-soft bg-transparent py-2.5 text-sm text-text-main outline-none transition-colors duration-[350ms] focus:border-accent" />
              </label>
            </div>
            <label className="block text-[0.66rem] font-medium text-text-muted">How can we help?
              <textarea required name="message" rows="4" className="mt-2 w-full resize-y border-b border-border-soft bg-transparent py-2.5 text-sm text-text-main outline-none transition-colors duration-[350ms] focus:border-accent" />
            </label>
            <button type="submit" disabled={submitting} className="inline-flex items-center gap-3 rounded-full bg-brand px-6 py-3.5 text-xs font-semibold text-brand-text transition-colors duration-[350ms] hover:opacity-90 disabled:cursor-wait disabled:opacity-70">
              {submitting ? "Sending…" : "Send enquiry"} <ArrowUpRight size={15} />
            </button>
            {status.message && <p role="status" className={`text-xs leading-6 ${status.type === "error" ? "text-badge" : status.type === "success" ? "text-text-heading" : "text-text-muted"}`}>{status.message}</p>}
          </form>
        </div>
      </section>
      <section className="page-shell pb-24 md:pb-32">
        <div className="overflow-hidden rounded-2xl bg-bg-alt">
          <iframe title="Map showing Bypass Garden Nursery in Kolkata" src={contactDetails.mapsEmbedUrl} className="h-[340px] w-full border-0 md:h-[480px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>
    </>
  );
}
