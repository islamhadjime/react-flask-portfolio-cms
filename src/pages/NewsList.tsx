import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNews } from "@/hooks/useSiteData";
import { resolveMediaUrl } from "@/lib/api";
import SiteLayout from "@/components/SiteLayout";

const formatDate = (iso: string | null, lang: "ru" | "en") => {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(lang === "ru" ? "ru-RU" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const NewsList = () => {
  const { t, language } = useLanguage();
  const { data: items = [], isLoading } = useNews();

  const backHome = language === "ru" ? "На главную" : "Back to home";
  const readMore = language === "ru" ? "Читать" : "Read";

  return (
    <SiteLayout>
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 py-24 sm:py-32">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          {backHome}
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-primary mb-3">
            {t.news.pretitle}
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground">
            {t.news.title}
          </h1>
        </motion.div>

        {isLoading ? (
          <p className="text-muted-foreground">{language === "ru" ? "Загрузка..." : "Loading..."}</p>
        ) : items.length === 0 ? (
          <p className="text-muted-foreground">{language === "ru" ? "Новостей пока нет" : "No news yet"}</p>
        ) : (
          <div className="space-y-6">
            {items.map((item, i) => {
              const title = language === "ru" ? item.titleRu : item.titleEn;
              const excerpt = language === "ru" ? item.excerptRu : item.excerptEn;
              const image = resolveMediaUrl(item.image);

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={`/news/${item.id}`}
                    className="group flex flex-col sm:flex-row gap-5 p-5 rounded-2xl bg-card/40 border border-primary/10 hover:border-primary/30 transition-all"
                  >
                    {image && (
                      <div className="sm:w-48 md:w-56 shrink-0 aspect-video sm:aspect-square rounded-xl overflow-hidden">
                        <img
                          src={image}
                          alt={title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                        <Calendar size={14} />
                        {formatDate(item.createdAt, language)}
                      </div>
                      <h2 className="text-xl font-heading font-semibold mb-2 group-hover:text-primary transition-colors">
                        {title}
                      </h2>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{excerpt}</p>
                      <span className="text-sm text-primary font-medium">{readMore} →</span>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </SiteLayout>
  );
};

export default NewsList;
