import { motion } from "framer-motion";
import { User, Briefcase, ShieldCheck, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLang } from "@/lib/lang-context";

const LoginButtons = () => {
  const navigate = useNavigate();
  const { t } = useLang();

  const roles = [
    {
      key: "citizen",
      title: t("citizen_portal"),
      desc: t("citizen_desc"),
      icon: User,
      path: "/login/citizen",
      gradient: "from-[#FF6B00] via-[#FF9933] to-[#FFB347]",
      glow: "shadow-orange-500/40 hover:shadow-orange-400/70",
      border: "border-[#FF9933]/40 hover:border-[#FF9933]/80",
      iconBg: "bg-gradient-to-br from-[#FF6B00]/30 to-[#FF9933]/20 border-[#FF9933]/40",
      iconColor: "text-[#FFB347]",
      badge: "CITIZEN",
      badgeColor: "bg-[#FF9933]/20 text-[#FFB347] border border-[#FF9933]/30",
      btnClass: "bg-gradient-to-r from-[#FF6B00] to-[#FF9933] hover:from-[#e55f00] hover:to-[#e8881f] shadow-orange-500/40",
      accentColor: "#FF9933",
      bgCard: "bg-gradient-to-b from-[#1a0f00]/80 to-[#0f0800]/60",
    },
    {
      key: "officer",
      title: t("officer_portal"),
      desc: t("officer_desc"),
      icon: Briefcase,
      path: "/login/officer",
      gradient: "from-[#1a56db] via-[#3b82f6] to-[#60a5fa]",
      glow: "shadow-blue-500/40 hover:shadow-blue-400/70",
      border: "border-blue-500/40 hover:border-blue-400/80",
      iconBg: "bg-gradient-to-br from-[#1a56db]/30 to-[#3b82f6]/20 border-blue-500/40",
      iconColor: "text-blue-300",
      badge: "OFFICER",
      badgeColor: "bg-blue-500/20 text-blue-300 border border-blue-500/30",
      btnClass: "bg-gradient-to-r from-[#1a56db] to-[#3b82f6] hover:from-[#1545b8] hover:to-[#2563eb] shadow-blue-500/40",
      accentColor: "#3b82f6",
      bgCard: "bg-gradient-to-b from-[#000d1a]/80 to-[#00080f]/60",
    },
    {
      key: "admin",
      title: t("admin_portal"),
      desc: t("admin_desc"),
      icon: ShieldCheck,
      path: "/login/admin",
      gradient: "from-[#047857] via-[#10b981] to-[#34d399]",
      glow: "shadow-emerald-500/40 hover:shadow-emerald-400/70",
      border: "border-emerald-500/40 hover:border-emerald-400/80",
      iconBg: "bg-gradient-to-br from-[#047857]/30 to-[#10b981]/20 border-emerald-500/40",
      iconColor: "text-emerald-300",
      badge: "ADMIN",
      badgeColor: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
      btnClass: "bg-gradient-to-r from-[#047857] to-[#10b981] hover:from-[#036644] hover:to-[#059669] shadow-emerald-500/40",
      accentColor: "#10b981",
      bgCard: "bg-gradient-to-b from-[#001409]/80 to-[#000f08]/60",
    },
  ];

  return (
    <section id="portals" className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #080e1a 0%, #0d1830 50%, #080e1a 100%)" }}>
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#FF9933]/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "4s" }} />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#10b981]/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "6s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#3b82f6]/4 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "5s" }} />
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "36px 36px" }} />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-white/8 border border-white/15 text-white/50 mb-4">
            Portal Access
          </span>
          <h2 className="text-4xl font-black text-white mb-3" style={{ letterSpacing: "-0.02em" }}>{t("portal_title")}</h2>
          <p className="text-white/40 text-lg">{t("portal_sub")}</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-7 max-w-5xl mx-auto">
          {roles.map((r, i) => (
            <motion.div key={r.key}
              initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.15, type: "spring", stiffness: 80 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className={`relative group rounded-2xl border backdrop-blur-md p-8 cursor-pointer transition-all duration-400 shadow-2xl ${r.border} ${r.glow} ${r.bgCard}`}
              onClick={() => navigate(r.path)}>

              {/* Top gradient line — thicker on hover */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl bg-gradient-to-r ${r.gradient} opacity-70 group-hover:opacity-100 group-hover:h-[3px] transition-all duration-300`} />

              {/* Glow behind card on hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-b ${r.gradient} opacity-0 group-hover:opacity-[0.06] transition-opacity duration-300`} />

              {/* Badge */}
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold tracking-widest mb-6 ${r.badgeColor}`}>
                {r.badge}
              </div>

              {/* Icon */}
              <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center mb-6 ${r.iconBg} group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                <r.icon className={`w-8 h-8 ${r.iconColor}`} />
              </div>

              <h3 className="text-xl font-bold text-white mb-3">{r.title}</h3>
              <p className="text-sm text-white/45 leading-relaxed mb-8">{r.desc}</p>

              {/* Login button */}
              <button className={`relative z-10 w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm text-white shadow-lg transition-all duration-200 group-hover:shadow-xl group-hover:scale-[1.03] ${r.btnClass}`}>
                {t("login_btn")} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default LoginButtons;
