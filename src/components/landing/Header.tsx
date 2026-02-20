import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Shield, Menu, X, ChevronDown, Globe } from "lucide-react";
import { useLang, LangCode } from "@/lib/lang-context";

const languages: { code: LangCode; native: string }[] = [
  { code: "en", native: "English" },
  { code: "hi", native: "हिन्दी" },
  { code: "ta", native: "தமிழ்" },
  { code: "bn", native: "বাংলা" },
  { code: "te", native: "తెలుగు" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const navigate = useNavigate();
  const loginRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const { lang, setLang, t } = useLang();

  const selectedLang = languages.find(l => l.code === lang) || languages[0];

  const navLinks = [
    { label: t("home"), href: "#home" },
    { label: t("features"), href: "#features" },
    { label: t("about"), href: "#about" },
    { label: t("contact"), href: "#contact" },
    { label: "FAQs", href: "/faq", external: true },
  ];

  const loginOptions = [
    { label: t("citizen_login"), href: "/login/citizen" },
    { label: t("officer_login"), href: "/login/officer" },
    { label: t("admin_login"), href: "/login/admin" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (loginRef.current && !loginRef.current.contains(e.target as Node)) setLoginOpen(false);
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (href === "#home") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    const el = document.getElementById(href.replace("#", ""));
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0a1e3d]/98 backdrop-blur-md shadow-2xl shadow-black/50 border-b border-white/10" : "bg-[#0f2a4d]"
      }`}>
        <div className="h-1 w-full bg-gradient-to-r from-[#FF9933] via-[#f97316] to-[#FF9933]" />

        <div className="bg-[#081529] border-b border-white/8 py-1 px-4 hidden md:flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="43" fill="none" stroke="#f97316" strokeWidth="5"/>
              <circle cx="50" cy="50" r="7" fill="#f97316"/>
              {Array.from({ length: 24 }).map((_, i) => {
                const rad = (i * 15 * Math.PI) / 180;
                return <line key={i} x1={50+10*Math.cos(rad)} y1={50+10*Math.sin(rad)} x2={50+36*Math.cos(rad)} y2={50+36*Math.sin(rad)} stroke="#f97316" strokeWidth="2.5"/>;
              })}
            </svg>
            <span className="text-white/60 text-[11px] tracking-widest uppercase font-medium">Government of India</span>
            <span className="text-white/30 text-xs mx-2">|</span>
            <span className="text-white/40 text-[11px]">भारत सरकार</span>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-white/40">
            <span>Ministry of Electronics & IT</span>
            <span className="text-white/20">|</span>
            <span className="text-[#f97316]">Digital India Initiative</span>
            <span className="text-white/20">|</span>
            <span>NIC Powered</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#f97316] to-[#dc6002] flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:shadow-orange-500/50 transition-shadow duration-300">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-[#0f2a4d] animate-pulse" />
              </div>
              <div>
                <div className="font-black text-xl text-white" style={{ fontFamily: "'Trebuchet MS', sans-serif", letterSpacing: "0.15em" }}>
                  JAN<span className="text-[#f97316]">RAKSHA</span>
                </div>
                <p className="text-[9px] text-white/45 tracking-widest uppercase -mt-0.5">Government of India Initiative</p>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                link.external ? (
                  <a key={link.href} href={link.href}
                    className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white hover:bg-white/8 rounded-lg transition-all duration-200 relative group cursor-pointer">
                    {link.label}
                    <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-[#f97316] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 rounded-full" />
                  </a>
                ) : (
                <a key={link.href} href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white hover:bg-white/8 rounded-lg transition-all duration-200 relative group cursor-pointer">
                  {link.label}
                  <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-[#f97316] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 rounded-full" />
                </a>
                )
              ))}

              {/* Language */}
              <div className="relative ml-1" ref={langRef}>
                <button onClick={() => { setLangOpen(!langOpen); setLoginOpen(false); }}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-white/8 rounded-lg transition-all duration-200 border border-white/10 hover:border-white/20">
                  <Globe className="w-4 h-4" />
                  <span className="text-xs font-medium">{selectedLang.native}</span>
                  <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`} />
                </button>
                {langOpen && (
                  <div className="absolute right-0 mt-2 w-44 bg-[#0a1e3d] border border-white/15 rounded-xl shadow-2xl overflow-hidden z-50">
                    {languages.map((l) => (
                      <button key={l.code} onClick={() => { setLang(l.code); setLangOpen(false); }}
                        className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between border-b border-white/5 last:border-0 ${
                          lang === l.code ? "bg-[#f97316]/15 text-[#f97316]" : "text-white/70 hover:text-white hover:bg-white/8"
                        }`}>
                        <span>{l.native}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Login */}
              <div className="relative ml-1" ref={loginRef}>
                <button onClick={() => { setLoginOpen(!loginOpen); setLangOpen(false); }}
                  className="flex items-center gap-2 px-5 py-2 bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40">
                  {t("login")}
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${loginOpen ? "rotate-180" : ""}`} />
                </button>
                {loginOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-[#0a1e3d] border border-white/15 rounded-xl shadow-2xl overflow-hidden z-50">
                    {loginOptions.map((opt) => (
                      <button key={opt.href} onClick={() => { navigate(opt.href); setLoginOpen(false); }}
                        className="w-full text-left px-4 py-3 text-sm text-white/80 hover:text-white hover:bg-white/8 transition-colors flex items-center gap-2 border-b border-white/5 last:border-0">
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            <button onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/8 transition-colors">
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-[#081529] border-t border-white/10 px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              link.external ? (
                <a key={link.href} href={link.href}
                  className="block px-4 py-2.5 text-sm font-medium text-white/70 hover:text-white hover:bg-white/8 rounded-lg transition-colors cursor-pointer">
                  {link.label}
                </a>
              ) : (
              <a key={link.href} href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block px-4 py-2.5 text-sm font-medium text-white/70 hover:text-white hover:bg-white/8 rounded-lg transition-colors cursor-pointer">
                {link.label}
              </a>
              )
            ))}
            <div className="pt-2 pb-1 border-t border-white/10">
              <p className="px-4 text-[10px] text-white/30 uppercase tracking-wider mb-2">Language</p>
              <div className="flex flex-wrap gap-1.5 px-4">
                {languages.map((l) => (
                  <button key={l.code} onClick={() => { setLang(l.code); setMenuOpen(false); }}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                      lang === l.code ? "bg-[#f97316] text-white" : "bg-white/8 text-white/60 hover:bg-white/15"
                    }`}>
                    {l.native}
                  </button>
                ))}
              </div>
            </div>
            <div className="pt-2 border-t border-white/10 space-y-1">
              {loginOptions.map((opt) => (
                <button key={opt.href} onClick={() => { navigate(opt.href); setMenuOpen(false); }}
                  className="w-full text-left px-4 py-2.5 text-sm font-medium text-[#f97316] hover:bg-white/8 rounded-lg transition-colors">
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>
      <div className="h-[calc(4rem+2.5rem+4px)] hidden md:block" />
      <div className="h-[calc(4rem+4px)] md:hidden" />
    </>
  );
};

export default Header;
