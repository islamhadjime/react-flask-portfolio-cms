import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNewsItem } from "@/hooks/useSiteData";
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

const NewsDetail = () => {
  const { id } = useParams();
  const newsId = Number(id);
  const { language } = useLanguage();
  const { data: item, isLoading, isError } = useNewsItem(newsId);

  const backToNews = language === "ru" ? "Все новости" : "All news";
  const backHome = language === "ru" ? "На главную" : "Back to home";
  const notFound = language === "ru" ? "Новость не найдена" : "News not found";

  if (isLoading) {
    return (
      <SiteLayout>
        <div className="container mx-auto max-w-3xl px-4 py-32 text-muted-foreground">
          {language === "ru" ? "Загрузка..." : "Loading..."}
        </div>
      </SiteLayout>
    );
  }

  if (isError || !item) {
    return (
      <SiteLayout>
        <div className="container mx-auto max-w-3xl px-4 py-32 text-center">
          <h1 className="text-2xl font-bold mb-4">{notFound}</h1>
          <Link to="/news" className="text-primary hover:underline">{backToNews}</Link>
        </div>
      </SiteLayout>
    );
  }

  const title = language === "ru" ? item.titleRu : item.titleEn;
  const content = language === "ru" ? item.contentRu : item.contentEn;
  const image = resolveMediaUrl(item.image);

  return (
    <SiteLayout>
      <article className="container mx-auto max-w-3xl px-4 sm:px-6 py-24 sm:py-32">
        <div className="flex flex-wrap items-center gap-4 mb-8 text-sm">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft size={16} />
            {backToNews}
          </Link>
          <span className="text-muted-foreground/50">·</span>
          <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
            {backHome}
          </Link>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Calendar size={16} />
            {formatDate(item.createdAt, language)}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-8 leading-tight">
            {title}
          </h1>

          {image && (
            <div className="rounded-2xl overflow-hidden mb-10 border border-primary/10">
              <img src={image} alt={title} className="w-full max-h-[480px] object-cover" />
            </div>
          )}

          <div className="prose prose-invert max-w-none">
            <div className="text-base sm:text-lg text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {content}
            </div>
          </div>
        </motion.div>

        <div className="mt-16 pt-8 border-t border-border/50">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <ArrowLeft size={16} />
            {backToNews}
          </Link>
        </div>
      </article>
    </SiteLayout>
  );
};

export default NewsDetail;
