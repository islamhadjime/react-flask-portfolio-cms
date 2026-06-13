import { motion } from "framer-motion";
import { type Project } from "@/data/projects";
import { useLanguage } from "@/contexts/LanguageContext";
import React from "react";

const ProjectCard = ({ project, onClick }: { project: Project; onClick: () => void }) => {
  const { language } = useLanguage();



  
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ rotateX: -3, rotateY: 3, scale: 1.02 }}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
      onClick={onClick}
      className="group cursor-pointer rounded-xl overflow-hidden bg-card/50 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-all duration-300"
    >
      <div className="aspect-video overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-heading font-semibold text-foreground mb-2">{project.title}</h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {language === 'ru' ? project.description : project.descriptionEn}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;