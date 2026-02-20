import { motion } from "framer-motion";
import { STATS } from "@/lib/mock-data";
import { useLang } from "@/lib/lang-context";

const StatsSection = () => {
  const { t } = useLang();
  const stats = [
    { label: "Total Complaints Filed", value: STATS.totalComplaints.toLocaleString() },
    { label: "Successfully Resolved", value: STATS.resolvedComplaints.toLocaleString() },
    { label: "Currently Pending", value: STATS.pendingComplaints.toLocaleString() },
    { label: "Avg Resolution (Days)", value: STATS.avgResolutionDays.toString() },
    { label: "Citizen Satisfaction", value: `${STATS.citizenSatisfaction}%` },
    { label: "Escalated Cases", value: STATS.escalated.toLocaleString() },
  ];
  return (
    <section id="about" className="py-16 bg-primary">
      <div className="container">
        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-center text-2xl font-heading font-bold text-primary-foreground mb-12">
          {t("stats_title")}
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
              <div className="text-3xl lg:text-4xl font-heading font-bold text-primary-foreground mb-1">{s.value}</div>
              <div className="text-sm text-primary-foreground/60">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default StatsSection;
