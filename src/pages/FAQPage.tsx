import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, ArrowLeft, ChevronDown, HelpCircle, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    category: "General",
    items: [
      { q: "What is JanRaksha?", a: "JanRaksha is an AI-powered National Grievance Redressal & Monitoring System by the Government of India. Citizens can file complaints, track status in real-time, and receive AI-driven government scheme recommendations." },
      { q: "Who can use JanRaksha?", a: "Any Indian citizen can register and use JanRaksha. Government officers manage complaints through the Officer Portal. Administrators oversee the full system through the Admin Portal." },
      { q: "Is JanRaksha free to use?", a: "Yes, completely free for all citizens. It is a Government of India initiative under the Digital India program." },
    ],
  },
  {
    category: "Filing a Grievance",
    items: [
      { q: "How do I file a grievance?", a: "Login as Citizen → Click 'File New Grievance' → Enter complaint title and description → AI auto-detects category and department → Submit. You get a unique Grievance ID to track your complaint." },
      { q: "What types of grievances can I file?", a: "Water Supply, Sanitation, Roads & Infrastructure, Health Services, Agriculture, Food & Ration (PDS), Housing, Electricity, Education, and many more categories." },
      { q: "How does AI auto-detect my grievance category?", a: "Our AI engine analyzes keywords in your complaint to classify it into the correct category and assign it to the relevant government department. You can also manually select a category." },
      { q: "What is a Grievance ID?", a: "After submitting, you receive a unique ID like 'GR-2024-0001'. Use this to track your complaint status anytime from the Track Complaints section." },
    ],
  },
  {
    category: "Tracking & Status",
    items: [
      { q: "How do I track my complaint status?", a: "Login → Click 'Track Complaints' → See all filed grievances with current status, assigned department, and officer remarks." },
      { q: "What do the different statuses mean?", a: "📋 Submitted — Received. ⚙️ In-Progress — Officer is working on it. ✅ Resolved — Complaint resolved. 🚨 Escalated — Escalated to higher authority." },
      { q: "How long does it take to resolve a grievance?", a: "HIGH priority: 3-5 working days. MEDIUM: 7-10 days. LOW: within 15 days. You receive updates at each stage." },
    ],
  },
  {
    category: "Account & Password",
    items: [
      { q: "How do I register as a citizen?", a: "Click Login → Citizen Login → Register here → Fill name, email, phone, set a security question & answer → Submit. Login immediately after registration." },
      { q: "I forgot my password. What do I do?", a: "On the login page, click 'Forgot Password?' → Enter your registered email → Answer your security question → Set a new password. Account restored immediately." },
      { q: "What is a security question and why do I need it?", a: "A personal question only you know the answer to. Used to verify your identity when you forget your password, so you can reset it without email OTP." },
    ],
  },
  {
    category: "Officer & Admin",
    items: [
      { q: "How do officers get access?", a: "Officer accounts are created by the system administrator. Officers cannot self-register. Contact your department admin for login credentials." },
      { q: "What can an officer do in the portal?", a: "View department grievances, update status (In-Progress, Resolved, Escalated), add remarks, and view analytics." },
      { q: "What does the Admin Portal provide?", a: "Full system access: AI analytics, grievance heatmaps, officer management, department statistics, and real-time monitoring of all complaints." },
    ],
  },
  {
    category: "AI & Schemes",
    items: [
      { q: "What are AI-powered scheme recommendations?", a: "Based on your grievance category, AI suggests relevant government schemes you may be eligible for. For example, a water complaint may recommend 'Jal Jeevan Mission'." },
      { q: "How accurate is the AI classification?", a: "Our AI achieves 70-97% confidence based on keyword matching. If classification seems incorrect, you can manually select the correct category." },
    ],
  },
];

const FAQPage = () => {
  const navigate = useNavigate();
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const filtered = faqs.map(cat => ({
    ...cat,
    items: cat.items.filter(
      item =>
        item.q.toLowerCase().includes(search.toLowerCase()) ||
        item.a.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter(cat => cat.items.length > 0);

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #0f2a4d 0%, #1a3a5c 50%, #0f2a4d 100%)" }}>
      <div className="h-1 bg-gradient-to-r from-[#FF9933] via-[#f97316] to-[#138808]" />
      <header className="bg-[#081529]/90 backdrop-blur-sm border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#f97316] to-[#dc6002] flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="font-black text-white text-lg" style={{ letterSpacing: "0.12em" }}>
              JAN<span className="text-[#f97316]">RAKSHA</span>
            </span>
          </div>
          <button onClick={() => navigate("/")} className="flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-[#f97316]/15 border border-[#f97316]/30 flex items-center justify-center mx-auto mb-4">
            <HelpCircle className="w-8 h-8 text-[#f97316]" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-3">Frequently Asked Questions</h1>
          <p className="text-white/50 text-base max-w-xl mx-auto">Find answers to common questions about JanRaksha.</p>
        </div>

        <div className="relative mb-10 max-w-lg mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <Input placeholder="Search questions..." value={search} onChange={e => setSearch(e.target.value)}
            className="pl-10 border-white/15 text-white placeholder:text-white/30 h-12 rounded-xl"
            style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-white/40">No results found for "{search}"</div>
        ) : (
          <div className="space-y-8">
            {filtered.map(cat => (
              <div key={cat.category}>
                <h2 className="text-[#f97316] font-bold text-sm uppercase tracking-widest mb-4 flex items-center gap-3">
                  <span className="h-px flex-1 bg-[#f97316]/20" />
                  {cat.category}
                  <span className="h-px flex-1 bg-[#f97316]/20" />
                </h2>
                <div className="space-y-3">
                  {cat.items.map((item, idx) => {
                    const key = `${cat.category}-${idx}`;
                    const isOpen = openItem === key;
                    return (
                      <div key={key} className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-white/20 transition-colors">
                        <button className="w-full text-left px-5 py-4 flex items-center justify-between gap-4"
                          onClick={() => setOpenItem(isOpen ? null : key)}>
                          <span className="text-white font-medium text-sm">{item.q}</span>
                          <ChevronDown className={`w-4 h-4 text-[#f97316] shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
                              <div className="px-5 pb-5 pt-1 border-t border-white/10">
                                <p className="text-white/70 text-sm leading-relaxed">{item.a}</p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 p-6 rounded-2xl border border-[#f97316]/20 bg-[#f97316]/5 text-center">
          <h3 className="text-white font-semibold mb-2">Still have questions?</h3>
          <p className="text-white/50 text-sm mb-4">Contact the JanRaksha helpdesk or visit your nearest Citizen Service Centre.</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="text-[#f97316]">📧 help@janraksha.gov.in</span>
            <span className="text-white/30">|</span>
            <span className="text-[#f97316]">📞 1800-111-0001 (Toll Free)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
