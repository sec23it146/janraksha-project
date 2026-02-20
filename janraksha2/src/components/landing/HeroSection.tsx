import { motion } from "framer-motion";
import { Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useLang } from "@/lib/lang-context";

const HeroSection = () => {
  const navigate = useNavigate();
  const { t } = useLang();

  return (
    <section id="home" className="relative overflow-hidden bg-primary min-h-[600px] flex items-center">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-saffron rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-india rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-1 bg-saffron" />
      <div className="container relative z-10 py-20 lg:py-28">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-saffron/20 border border-saffron/30">
              <Shield className="w-8 h-8 text-saffron" />
            </div>
            <span className="text-saffron font-heading font-semibold text-lg tracking-wide uppercase">{t("hero_badge")}</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-heading font-800 text-primary-foreground mb-6 tracking-tight">
            {t("hero_title")}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl lg:text-2xl text-primary-foreground/80 mb-4 font-body">
            {t("hero_sub")}
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="text-primary-foreground/60 mb-10 max-w-xl mx-auto">
            {t("hero_desc")}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-saffron text-saffron-foreground hover:bg-saffron/90 shadow-lg font-heading text-lg px-8 py-6"
              onClick={() => navigate("/login/citizen")}>
              {t("hero_btn1")} <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-heading text-lg px-8 py-6"
              onClick={() => navigate("/login/officer")}>
              {t("hero_btn2")}
            </Button>
          </motion.div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-green-india" />
    </section>
  );
};
export default HeroSection;
