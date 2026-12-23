import { useState } from "react";
import { Mail, MapPin, ArrowUpRight, Copy, Check, ExternalLink, Linkedin } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const EMAIL = "rotem.lubovitch@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/rotem-lubovitch-019l/";

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard
      ?.writeText(EMAIL)
      .then(() => {
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 3000);
      })
      .catch(() => {
        // Clipboard permission can be restricted in some embedded contexts
        setCopiedEmail(false);
      });
  };

  const isMobile =
    typeof navigator !== "undefined" &&
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const subjectText = "Portfolio Inquiry for Rotem Lubovitch";
  const bodyText = "Hi Rotem,\n\nI came across your portfolio and would love to connect!";
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(
    subjectText
  )}&body=${encodeURIComponent(bodyText)}`;
  const mailtoUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(
    subjectText
  )}&body=${encodeURIComponent(bodyText)}`;

  return (
    <section id="contact" className="w-full bg-brand-navy text-brand-cream py-28 px-6 md:px-12 relative overflow-hidden">
      {/* Decorative ambient blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-brand-coral/10 blur-[100px] pointer-events-none animate-float" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[300px] md:w-[450px] h-[300px] md:h-[450px] rounded-full bg-brand-sage/10 blur-[80px] pointer-events-none animate-float-delayed" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* SECTION HEADER */}
        <div className="text-center mb-16">
          <AnimatedSection id="contact-header">
            <span className="font-mono text-xs tracking-widest uppercase text-brand-sage font-bold">
              Get In Touch
            </span>
            <h2 className="font-serif font-bold text-4xl md:text-6xl text-brand-cream tracking-tight leading-tight mt-3 mb-6">
              Let's work together.
            </h2>
            <p className="font-sans font-light text-brand-cream/80 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              I'm currently open to marketing internships, social media projects, and creative collaborations. If you think we'd be a good fit — reach out.
            </p>
          </AnimatedSection>
        </div>

        {/* DETAILS STRIP */}
        <div
          id="contact-details-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center mb-16 border-y border-white/10 py-10"
        >
          {/* Email Summary */}
          <div className="flex flex-col items-center">
            <div className="p-3 bg-white/5 text-brand-coral rounded-2xl mb-4">
              <Mail className="w-5 h-5" />
            </div>
            <span className="font-mono text-[9px] tracking-widest text-brand-sage uppercase font-bold block mb-1">
              Email Me Directly
            </span>
            <span className="font-sans font-normal text-brand-cream text-base">
              {EMAIL}
            </span>
          </div>

          {/* Location Card */}
          <div className="flex flex-col items-center">
            <div className="p-3 bg-white/5 text-brand-sage rounded-2xl mb-4">
              <MapPin className="w-5 h-5" />
            </div>
            <span className="font-mono text-[9px] tracking-widest text-brand-sage uppercase font-bold block mb-1">
              Location
            </span>
            <span className="font-sans font-semibold text-brand-cream text-base">
              Cupertino, CA (Bay Area)
            </span>
          </div>
        </div>

        {/* DIRECT CONNECT OPTIONS */}
        <div
          id="contact-connect-container"
          className="bg-brand-navy-light/60 border border-white/10 p-8 md:p-12 rounded-3xl backdrop-blur-sm shadow-2xl"
        >
          <div className="text-center mb-10">
            <h3 className="font-serif font-semibold text-2xl md:text-3xl text-brand-cream">
              Reach Out Directly
            </h3>
            <p className="text-brand-cream/70 text-sm font-sans mt-2">
              Email me at {EMAIL} or connect with me on LinkedIn.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email Card */}
            <div className="bg-brand-navy/70 border border-white/10 rounded-2xl p-6 md:p-7 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-brand-coral/15 text-brand-coral flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="font-mono text-[10px] tracking-widest uppercase text-brand-sage font-bold block mb-1">
                  Email
                </span>
                <h4 className="font-serif font-bold text-xl text-brand-cream mb-2">
                  Send an email
                </h4>
                <p className="font-sans text-sm text-brand-cream/75 font-light leading-relaxed mb-6">
                  {EMAIL}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  id="contact-open-gmail-btn"
                  href={isMobile ? mailtoUrl : gmailComposeUrl}
                  target={isMobile ? undefined : "_blank"}
                  rel={isMobile ? undefined : "noopener noreferrer"}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand-coral hover:bg-brand-coral-hover text-brand-cream font-sans font-semibold text-sm rounded-xl transition-colors shadow-lg shadow-brand-coral/15"
                >
                  <span>{isMobile ? "Write Email" : "Open in Gmail"}</span>
                  {isMobile ? <Mail className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                </a>
                <button
                  id="contact-copy-email-btn"
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white/5 hover:bg-white/10 text-brand-cream border border-white/15 font-sans font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-brand-sage" />
                      <span className="text-brand-sage">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <a
                id="contact-mailto-link"
                href={isMobile ? gmailComposeUrl : mailtoUrl}
                target={isMobile ? "_blank" : undefined}
                rel={isMobile ? "noopener noreferrer" : undefined}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-brand-cream/55 hover:text-brand-cream transition-colors self-start"
              >
                <span>{isMobile ? "Or open Gmail in browser" : "Or open your default mail app"}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* LinkedIn Card */}
            <div className="bg-brand-navy/70 border border-white/10 rounded-2xl p-6 md:p-7 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-brand-sage/15 text-brand-sage flex items-center justify-center mb-4">
                  <Linkedin className="w-5 h-5" />
                </div>
                <span className="font-mono text-[10px] tracking-widest uppercase text-brand-sage font-bold block mb-1">
                  LinkedIn
                </span>
                <h4 className="font-serif font-bold text-xl text-brand-cream mb-2">
                  Connect on LinkedIn
                </h4>
                <p className="font-sans text-sm text-brand-cream/75 font-light leading-relaxed mb-6">
                  See my latest updates, roles, and experience, or send me a connection request directly.
                </p>
              </div>

              <a
                id="contact-linkedin-btn"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand-sage hover:opacity-90 text-brand-navy font-sans font-semibold text-sm rounded-xl transition-opacity"
              >
                <span>Visit LinkedIn Profile</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <span className="mt-4 text-xs font-mono text-brand-cream/45 truncate">
                linkedin.com/in/rotem-lubovitch-019l
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
