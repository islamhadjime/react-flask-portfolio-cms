



import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { useLanguage } from "@/contexts/LanguageContext";


const ProjectModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  const { language } = useLanguage();
  
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
      style={{ zIndex: 9999 }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-card border border-primary/20 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative z-[10000]"
      >
        <div className="aspect-video overflow-hidden rounded-t-2xl">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        </div>
        <div className="p-8">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-3xl font-heading font-bold text-foreground">{project.title}</h2>
            <button 
              onClick={onClose} 
              className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-full hover:bg-white/10"
            >
              <X size={24} />
            </button>
          </div>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            {language === 'ru' ? project.longDescriptionRu : project.longDescription}
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((t) => (
              <span key={t} className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                {t}
              </span>
            ))}
          </div>
          <div className="flex gap-4">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium text-sm hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
              >
                <ExternalLink size={16} /> {language === 'ru' ? 'Демо' : 'Live Demo'}
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-foreground text-sm hover:bg-muted transition-colors"
              >
                <Github size={16} /> GitHub
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};


export default ProjectModal;