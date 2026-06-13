import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSiteSettingsData } from "@/contexts/LanguageContext";
import { resolveMediaUrl } from "@/lib/api";
import LanguageSwitcher from "./LanguageSwitcher";

const Navbar = () => {
  const { t } = useLanguage();
  const settings = useSiteSettingsData();
  const logoUrl = resolveMediaUrl(settings?.logoUrl);
  const logoText = settings?.logoText || t.hero.brandName;

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 backdrop-blur-xl bg-background/80"
    >
      <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => scrollTo("#hero")}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity duration-300 focus:outline-none"
          aria-label="Scroll to top"
        >
          {logoUrl ? (
            <img src={logoUrl} alt={logoText} className="h-7 w-auto object-contain" />
          ) : (
            <svg viewBox="0 0 250 40" className="h-5 sm:h-7 w-auto" xmlns="http://www.w3.org/2000/svg">
              <g fill="currentColor">
                <polygon points="0,0 12,0 12,18 0,30" />
                <polygon points="18,12 30,0 30,30 18,30" />
              </g>
              <text x="45" y="26" fontFamily="'Space Grotesk', sans-serif" fontWeight="700" fontSize="25" letterSpacing="0.08em" fill="currentColor">
                {logoText}
              </text>
            </svg>
          )}
        </button>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
