import { motion } from "framer-motion";
import { Brain, MapPin, BarChart3, Shield, Users, Zap, FileText, Bell } from "lucide-react";
import { useLang } from "@/lib/lang-context";

const featureKeys = [
  { icon: Brain, title: "AI Classification", desc: "Auto-categorize complaints using NLP and assign to correct department" },
  { icon: MapPin, title: "Geo-Clustering", desc: "Identify complaint hotspots with location-based clustering & heatmaps" },
  { icon: Zap, title: "Priority Scoring", desc: "AI-driven urgency scoring with automatic escalation for critical issues" },
  { icon: BarChart3, title: "Live Analytics", desc: "Real-time dashboards with department-wise trends and officer metrics" },
  { icon: Shield, title: "Welfare Mapping", desc: "Auto-recommend government schemes based on grievance category" },
  { icon: Users, title: "Role-Based Access", desc: "Citizen, Officer & Admin portals with secure JWT authentication" },
  { icon: FileText, title: "Multi-Language", desc: "Support for Hindi, Bengali, Tamil, Telugu and English submissions" },
  { icon: Bell, title: "Smart Alerts", desc: "Automated notifications on status updates and escalations" },
];

const FeaturesGrid = () => {
  const { t } = useLang();
  return (
    <section id="features" className="py-20 bg-background">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">{t("feat_title")}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{t("feat_sub")}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureKeys.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="group p-6 rounded-xl border border-border bg-card hover:shadow-lg hover:border-saffron/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-saffron/10 transition-colors">
                <f.icon className="w-6 h-6 text-primary group-hover:text-saffron transition-colors" />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default FeaturesGrid;
