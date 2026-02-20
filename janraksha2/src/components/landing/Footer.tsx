import { Shield, Mail, Phone, MapPin, ExternalLink, Twitter, Linkedin, Youtube, ArrowRight, Globe, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useLang } from "@/lib/lang-context";

const languages = [
  { code: "en" as const, native: "English" },
  { code: "hi" as const, native: "हिन्दी" },
  { code: "ta" as const, native: "தமிழ்" },
  { code: "bn" as const, native: "বাংলা" },
  { code: "te" as const, native: "తెలుగు" },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "File Grievance", href: "/login/citizen" },
  { label: "Citizen Portal", href: "/login/citizen" },
  { label: "Officer Portal", href: "/login/officer" },
  { label: "Admin Portal", href: "/login/admin" },
];

const govResources = [
  { label: "Digital India", href: "https://digitalindia.gov.in" },
  { label: "MyGov India", href: "https://mygov.in" },
  { label: "PMO India", href: "https://pmindia.gov.in" },
  { label: "RTI Online", href: "https://rtionline.gov.in" },
  { label: "Data.gov.in", href: "https://data.gov.in" },
];

const Footer = () => {
  const [highContrast, setHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState<"normal" | "large">("normal");
  const { lang, setLang } = useLang();

  return (
    <>
      {/* ── CONTACT SECTION (this is what #contact scrolls to) ── */}
      <section id="contact" className="py-16 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #050d1a 0%, #0a1628 100%)" }}>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="container max-w-5xl mx-auto px-4 text-center">
          <p className="text-[#f97316] text-xs font-bold uppercase tracking-widest mb-3">Contact Us</p>
          <h2 className="text-3xl font-black text-white mb-2">Get in Touch</h2>
          <p className="text-white/40 mb-10 text-sm">We're here to help. Reach out via any of the channels below.</p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: Mail, label: "Email Support", value: "support@janraksha.gov.in", href: "mailto:support@janraksha.gov.in", sub: "Response within 24 hours" },
              { icon: Phone, label: "Toll-Free Helpline", value: "1800-111-555", href: "tel:1800111555", sub: "Mon–Sat, 9AM–6PM IST" },
              { icon: MapPin, label: "Head Office", value: "Electronics Niketan, New Delhi", href: "#", sub: "6 CGO Complex, 110003" },
            ].map(({ icon: Icon, label, value, href, sub }) => (
              <a key={label} href={href}
                className="group flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#f97316]/40 hover:bg-[#f97316]/5 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-[#f97316]/12 border border-[#f97316]/25 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 text-[#f97316]" />
                </div>
                <div>
                  <p className="text-[10px] text-white/30 uppercase tracking-wider mb-1">{label}</p>
                  <p className="text-sm font-semibold text-white/80 group-hover:text-[#f97316] transition-colors">{value}</p>
                  <p className="text-xs text-white/30 mt-0.5">{sub}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className={`text-white relative overflow-hidden ${highContrast ? "bg-black" : "bg-[#040a14]"}`}>
        <div className="h-1 flex">
          <div className="flex-1 bg-[#FF9933]" />
          <div className="flex-1 bg-white/30" />
          <div className="flex-1 bg-[#138808]" />
        </div>

        <div className="absolute inset-0 opacity-[0.025]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: "36px 36px"
        }} />

        <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 ${fontSize === "large" ? "text-base" : "text-sm"}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

            {/* Col 1 — About */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#f97316] to-[#dc6002] flex items-center justify-center shadow-lg shadow-orange-500/20">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-black text-xl text-white tracking-wider" style={{ fontFamily: "'Trebuchet MS', sans-serif", letterSpacing: "0.12em" }}>
                    JAN<span className="text-[#f97316]">RAKSHA</span>
                  </div>
                  <p className="text-[9px] text-white/40 tracking-widest uppercase">Govt. of India Initiative</p>
                </div>
              </div>
              <p className="text-white/45 leading-relaxed mb-5 text-xs">
                An AI-driven national grievance redressal platform enabling every citizen to voice concerns with full transparency.
              </p>
              <div className="flex gap-2 mb-5">
                {[{ icon: Twitter, label: "Twitter" }, { icon: Linkedin, label: "LinkedIn" }, { icon: Youtube, label: "YouTube" }].map(({ icon: Icon, label }) => (
                  <a key={label} href="#" aria-label={label}
                    className="w-9 h-9 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center text-white/45 hover:text-[#f97316] hover:bg-white/12 hover:border-[#f97316]/30 transition-all duration-200">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <Globe className="w-3 h-3 text-[#f97316]" />
                  <span className="text-[10px] text-white/40 uppercase tracking-wider">Language</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {languages.map((l) => (
                    <button key={l.code} onClick={() => setLang(l.code)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all duration-150 border ${
                        lang === l.code
                          ? "bg-[#f97316] border-[#f97316] text-white"
                          : "bg-white/6 border-white/10 text-white/55 hover:text-[#f97316] hover:border-[#f97316]/30 hover:bg-white/10"
                      }`}>
                      {l.native}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Col 2 — Quick Links */}
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-5 flex items-center gap-2">
                <span className="w-4 h-0.5 bg-[#f97316] rounded-full" />Quick Links
              </h3>
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="group flex items-center gap-2 text-white/50 hover:text-[#f97316] transition-colors duration-200 text-xs">
                      <ArrowRight className="w-3.5 h-3.5 text-white/20 group-hover:text-[#f97316] group-hover:translate-x-0.5 transition-all duration-200" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3 — Gov Resources */}
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-5 flex items-center gap-2">
                <span className="w-4 h-0.5 bg-[#f97316] rounded-full" />Gov. Resources
              </h3>
              <ul className="space-y-2.5">
                {govResources.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer"
                      className="group flex items-center gap-2 text-white/50 hover:text-[#f97316] transition-colors duration-200 text-xs">
                      <ArrowRight className="w-3.5 h-3.5 text-white/20 group-hover:text-[#f97316] group-hover:translate-x-0.5 transition-all duration-200" />
                      {link.label}
                      <ExternalLink className="w-3 h-3 text-white/15 group-hover:text-[#f97316]/50" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-3 rounded-xl bg-white/5 border border-white/10">
                <p className="text-[10px] text-white/35 uppercase tracking-wider mb-0.5">Powered by</p>
                <p className="text-xs text-white/65 font-semibold">National Informatics Centre</p>
                <p className="text-[10px] text-white/30">Ministry of Electronics & IT</p>
              </div>
            </div>

            {/* Col 4 — Accessibility */}
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-5 flex items-center gap-2">
                <span className="w-4 h-0.5 bg-[#f97316] rounded-full" />Accessibility
              </h3>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <Eye className="w-3 h-3 text-[#f97316]" />
                  <span className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">Display Options</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-white/50">High Contrast</span>
                  <button onClick={() => setHighContrast(!highContrast)}
                    className={`w-10 h-5 rounded-full transition-all duration-200 relative ${highContrast ? "bg-[#f97316]" : "bg-white/15"}`}>
                    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-200 ${highContrast ? "left-5" : "left-0.5"}`} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-white/50">Large Text</span>
                  <button onClick={() => setFontSize(fontSize === "normal" ? "large" : "normal")}
                    className={`w-10 h-5 rounded-full transition-all duration-200 relative ${fontSize === "large" ? "bg-[#f97316]" : "bg-white/15"}`}>
                    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-200 ${fontSize === "large" ? "left-5" : "left-0.5"}`} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-10 pt-5 border-t border-white/10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              <p className="text-[11px] text-white/30 text-center md:text-left">
                © 2026 <span className="text-white/50 font-semibold">JANRAKSHA</span> — National Grievance Redressal System, Government of India.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-1 text-[11px] text-white/30">
                {["Privacy Policy", "Terms of Use", "Accessibility", "Sitemap"].map((item, i, arr) => (
                  <span key={item} className="flex items-center gap-1">
                    <a href="#" className="hover:text-[#f97316] transition-colors px-1.5 py-0.5 hover:bg-white/5 rounded">{item}</a>
                    {i < arr.length - 1 && <span className="text-white/15">|</span>}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-4 flex h-0.5 rounded-full overflow-hidden">
              <div className="flex-1 bg-[#FF9933]" />
              <div className="flex-1 bg-white/20" />
              <div className="flex-1 bg-[#138808]" />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
