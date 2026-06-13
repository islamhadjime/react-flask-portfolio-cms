import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNews } from "@/hooks/useSiteData";
import { resolveMediaUrl } from "@/lib/api";

const News = () => {
  const { t, language } = useLanguage();
  const { data: items = [] } = useNews();

  const readMore = language === "ru" ? "Читать далее" : "Read more";
  const viewAll = language === "ru" ? "Все новости" : "All news";

  if (!items.length) return null;

  return (
    <section id="news" className="relative z-10 py-20 sm:py-32">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-primary mb-3">
            {t.news.pretitle}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground">
            {t.news.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.slice(0, 3).map((item, i) => {
            const title = language === "ru" ? item.titleRu : item.titleEn;
            const excerpt = language === "ru" ? item.excerptRu : item.excerptEn;
            const image = resolveMediaUrl(item.image);

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link
                  to={`/news/${item.id}`}
                  className="group block h-full rounded-xl overflow-hidden bg-card/50 border border-primary/10 hover:border-primary/30 transition-all hover:-translate-y-1"
                >
                  {image && (
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-lg font-heading font-semibold mb-2 group-hover:text-primary transition-colors">
                      {title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-3">{excerpt}</p>
                    <span className="text-sm text-primary font-medium inline-flex items-center gap-1">
                      {readMore}
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>

        {items.length > 0 && (
          <div className="text-center mt-10">
            <Link
              to="/news"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-all text-sm font-medium"
            >
              {viewAll}
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default News;
