import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Newspaper, Briefcase, FolderOpen, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const TabBar = () => {
  const [activeSection, setActiveSection] = useState<string>("services");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useLanguage();
  const observerRef = useRef<IntersectionObserver | null>(null);

  const tabs = [
    { id: "services", label: t.nav.services, icon: Briefcase, href: "#services" },
    { id: "projects", label: t.nav.projects, icon: FolderOpen, href: "#projects" },
    { id: "news", label: t.nav.news, icon: Newspaper, href: "#news" },
    { id: "contact", label: t.nav.contact, icon: Mail, href: "#contact" },
  ];

  useEffect(() => {
    const sections = tabs.map((tab) => document.querySelector(tab.href));

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            if (id) setActiveSection(id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      if (section) observerRef.current?.observe(section);
    });

    return () => observerRef.current?.disconnect();
  }, [t]);

  useEffect(() => {
    const checkModal = () => {
      const modal = document.querySelector('[style*="z-index: 9999"]');
      setIsModalOpen(!!modal);
    };

    const interval = setInterval(checkModal, 100);

    const handleProjectClick = () => setIsModalOpen(true);
    const handleModalClose = () => setIsModalOpen(false);

    document.addEventListener("project-modal-open", handleProjectClick);
    document.addEventListener("project-modal-close", handleModalClose);

    return () => {
      clearInterval(interval);
      document.removeEventListener("project-modal-open", handleProjectClick);
      document.removeEventListener("project-modal-close", handleModalClose);
    };
  }, []);

  const handleTap = (tab: (typeof tabs)[0]) => {
    setActiveSection(tab.id);
    document.querySelector(tab.href)?.scrollIntoView({ behavior: "smooth" });
  };

  if (isModalOpen) return null;

  return (
    <div className="fixed bottom-2 left-1/2 -translate-x-1/2 z-50 px-4 w-full max-w-sm">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="relative"
      >
        <div
          className="relative flex items-center justify-around rounded-[28px] py-2 px-2 overflow-hidden"
          style={{
            background: `
              linear-gradient(
                135deg,
                rgba(255, 255, 255, 0.12) 0%,
                rgba(255, 255, 255, 0.05) 50%,
                rgba(255, 255, 255, 0.08) 100%
              )
            `,
            backdropFilter: "blur(24px) saturate(180%)",
            WebkitBackdropFilter: "blur(24px) saturate(180%)",
            boxShadow: `
              0 8px 32px rgba(0, 0, 0, 0.4),
              inset 0 1px 0 rgba(255, 255, 255, 0.15),
              inset 0 -1px 0 rgba(0, 0, 0, 0.1),
              0 0 0 1px rgba(255, 255, 255, 0.08)
            `,
          }}
        >
          <div
            className="absolute top-0 left-4 right-4 h-[1px] rounded-full"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
            }}
          />

          <div
            className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-4 rounded-full"
            style={{
              background: "linear-gradient(180deg, rgba(255,255,255,0.15), transparent)",
              filter: "blur(4px)",
            }}
          />

          {tabs.map((tab) => {
            const isActive = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTap(tab)}
                className="relative flex flex-col items-center gap-0.5 px-5 py-2 rounded-2xl transition-all duration-300"
              >
                {isActive && (
                  <motion.div
                    layoutId="active-tab-pill"
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      background: `
                        linear-gradient(
                          180deg,
                          rgba(0, 255, 200, 0.25) 0%,
                          rgba(0, 255, 200, 0.1) 100%
                        )
                      `,
                      boxShadow: `
                        0 0 20px rgba(0, 255, 200, 0.3),
                        inset 0 1px 0 rgba(255, 255, 255, 0.2)
                      `,
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}

                <motion.div
                  animate={{ scale: isActive ? 1.1 : 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="relative z-10"
                >
                  <tab.icon
                    size={22}
                    className={isActive ? "text-primary" : "text-white/60"}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                </motion.div>

                <span
                  className={`text-[11px] font-medium relative z-10 transition-colors duration-200 ${
                    isActive ? "text-primary" : "text-white/60"
                  }`}
                >
                  {tab.label}
                </span>

             
              </button>
            );
          })}
        </div>

        <div className="flex justify-center mt-3">
          <div
            className="w-32 h-1 rounded-full"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
            }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default TabBar;