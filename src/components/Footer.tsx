import { Github } from "lucide-react";
import { useLanguage, useSiteSettingsData } from "@/contexts/LanguageContext";

const Footer = () => {
  const { language } = useLanguage();
  const settings = useSiteSettingsData();
  const footerText = language === "ru"
    ? settings?.footerTextRu || "Digital Studio. Все права защищены."
    : settings?.footerTextEn || "Digital Studio. All rights reserved.";
  const githubUrl = settings?.githubUrl || "https://github.com";

  return (
    <footer className="relative z-10 border-t border-border/50 py-10 sm:px-2 h-[230px]">
      <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {footerText}
        </p>
        <div className="flex items-center gap-4">
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Github size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
