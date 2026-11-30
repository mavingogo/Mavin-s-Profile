import { Mail, Phone, MessageCircle, Linkedin, Github } from "lucide-react";
import { profile } from "@/data/profileData";

const row =
  "flex items-center gap-3 rounded-lg border border-zinc-200 px-4 py-3 text-sm font-medium transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-zinc-800 dark:hover:bg-zinc-800";

export default function ContactSection() {
  const { email, phone } = profile.contact;
  const { linkedin, github } = profile.links;
  const whatsapp = `https://wa.me/${phone.replace(/\D/g, "")}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto w-full max-w-4xl px-4 pb-20"
    >
      <div className="rounded-xl border border-zinc-200 bg-white/80 p-6 dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-8">
        <h2 id="contact-heading" className="text-xl font-semibold tracking-tight">
          Get in touch
        </h2>
        <p className="mt-1 max-w-prose text-sm text-zinc-600 dark:text-zinc-400">
          For internships, consulting or speaking, email is the fastest way to reach me.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <a href={`mailto:${email}`} className={row}>
            <Mail size={18} aria-hidden="true" className="text-sky-500" />
            <span className="truncate">{email}</span>
          </a>
          <a href={`tel:${phone}`} className={row}>
            <Phone size={18} aria-hidden="true" className="text-emerald-500" />
            {phone}
          </a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={row}>
            <MessageCircle size={18} aria-hidden="true" className="text-emerald-500" />
            Message on WhatsApp
          </a>
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className={row}>
              <Linkedin size={18} aria-hidden="true" className="text-sky-500" />
              LinkedIn
            </a>
          )}
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className={row}>
              <Github size={18} aria-hidden="true" className="text-violet-500" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
