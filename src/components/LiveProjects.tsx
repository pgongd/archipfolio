import React from 'react';
import { motion } from "motion/react";
import { Globe, ShieldCheck, ExternalLink } from "lucide-react";
import { LiveProject } from "../types";

interface LiveProjectsProps {
  projects: LiveProject[];
}

export const LiveProjects: React.FC<LiveProjectsProps> = ({ projects }) => {
  return (
    <section className="space-y-16 pt-10 border-t border-gray-200">
      <div className="flex items-center gap-4">
        <Globe className="text-[#4F46E5] w-6 h-6" />
        <h2 className="text-2xl font-bold uppercase tracking-tight">Practice Archive</h2>
        <div className="h-px flex-1 bg-gray-200"></div>
      </div>
      <div className="grid gap-8">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
          >
            <div className="flex flex-col md:flex-row justify-between gap-8">
              <div className="space-y-6 flex-1">
                <div className="space-y-2">
                  <h3 className="text-2xl font-extrabold text-[#111827] group-hover:text-[#4F46E5] transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-2 flex-wrap">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-indigo-50 text-[#4F46E5] rounded-md text-xs font-bold uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-[#4B5563] leading-relaxed group-hover:text-[#111827] transition-colors">
                  {project.description}
                </p>
                <div className="flex items-center gap-2 text-xs font-black text-indigo-400">
                  <ShieldCheck className="w-4 h-4" />
                  {project.contribution}
                </div>
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 inline-flex items-center justify-center gap-2 w-full md:w-44 h-12 bg-[#111827] text-white rounded-xl font-bold text-sm hover:bg-[#4F46E5] transition-all"
                onClick={(e) => project.link === "#" && e.preventDefault()}
              >
                사이트 보기 <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
