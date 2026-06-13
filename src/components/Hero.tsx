
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useStats } from "@/hooks/useSiteData";

const useTypewriter = (text: string, speed = 80, delay = 500) => {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    let interval: NodeJS.Timeout;
    
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.slice(0, i + 1));
          i++;
        } else {
          setDone(true);
          clearInterval(interval);
        }
      }, speed);
    }, delay);
    
    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, speed, delay]);

  return { displayed, done };
};

const Hero = () => {
  const { t, language } = useLanguage();
  const { data: stats = [] } = useStats();
  
  const line1 = useTypewriter(t.hero.titleLine1, 100, 400);
  const line2 = useTypewriter(t.hero.titleLine2, 80, 1500);


  const scrollToContact = () => {
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-[640px] sm:min-h-[650px] md:min-h-[700px] lg:min-h-[80vh] flex items-center justify-center px-4 sm:px-6 py-12">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-transparent to-transparent" />
      
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xs sm:text-sm uppercase tracking-[0.3em] text-purple-400 mb-4 sm:mb-6"
        >
          {t.hero.pretitle}
        </motion.p>

        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-tight mb-4 sm:mb-6">
          <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            {line1.displayed}
            {!line1.done && (
              <span className="inline-block w-[2px] sm:w-[3px] h-[0.8em] bg-purple-400 ml-1 animate-pulse align-middle" />
            )}
          </span>
          <br />
          <span className="text-white">
            {line2.displayed}
            {line1.done && !line2.done && (
              <span className="inline-block w-[2px] sm:w-[3px] h-[0.8em] bg-purple-400 ml-1 animate-pulse align-middle" />
            )}
            {line2.done && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 1, ease: "steps(1)" }}
                className="inline-block w-[2px] sm:w-[3px] h-[0.8em] bg-purple-400 ml-1 align-middle"
              />
            )}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: line2.done ? 1 : 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto mb-6 sm:mb-10 px-4"
        >
          <span className="text-purple-400 font-semibold">{t.hero.brandName}</span>
          {t.hero.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: line2.done ? 1 : 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-4 justify-center mb-8 sm:mb-10"
        >
     
          
          <motion.button
            onClick={scrollToContact}
            className="group inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-full border border-purple-500/30 text-purple-400 hover:bg-purple-500/10 transition-all duration-300 text-sm sm:text-base"
          >
            {t.hero.buttonSecondary}
          </motion.button>
        </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="w-100 flex items-center justify-center "
          >
            <div className="w-5 h-8 rounded-full border-2 border-gray-500/30 flex justify-center pt-1.5">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-1 h-1 rounded-full bg-purple-400"
              />
            </div>
          </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: line2.done ? 1 : 0, y: line2.done ? 0 : 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-6 sm:gap-10 mt-4 pt-4 border-t border-purple-500/20"
        >
          {stats.map((stat) => (
            <div key={stat.id} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-purple-400">{stat.value}</div>
              <div className="text-xs text-gray-400">
                {language === "ru" ? stat.labelRu : stat.labelEn}
              </div>
            </div>
          ))}
        </motion.div>
      </div>


    </section>
  );
};

export default Hero;