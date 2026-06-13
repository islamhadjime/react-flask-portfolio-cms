
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { useServices } from "@/hooks/useSiteData";
import { getServiceIcon } from "@/lib/serviceIcons";

const Services = () => {
  const { t, language } = useLanguage();
  const { data: services = [] } = useServices();

  return (
    <section id="services" className="relative z-10 pt-20 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent opacity-30" />

      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-primary mb-3">
            {t.services.pretitle}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground">
            {t.services.title}
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            {t.services.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {services.map((service, i) => {
            const Icon = getServiceIcon(service.icon);
            const title = language === "ru" ? service.titleRu : service.titleEn;
            const description = language === "ru" ? service.descriptionRu : service.descriptionEn;
            const gradient = service.gradient || "from-purple-500/20 to-pink-500/20";

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="group relative p-6 rounded-2xl bg-card/40 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-all duration-300 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={24} className="text-primary group-hover:text-secondary transition-colors" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground/90 transition-colors">
                    {description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 border border-primary/10 text-center"
        >
          <p className="text-sm sm:text-base text-muted-foreground">
            <span className="text-foreground font-semibold">{t.hero.brandName}</span>
            {t.services.bottomText}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
