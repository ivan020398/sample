"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  getSkillColor,
  getSkillBrandColor,
  isRestApiSkill,
  skillIconMap,
} from "@/components/icons/SkillIcons";
import { ArrowsRightLeftIcon } from "@heroicons/react/24/outline";
import { skills } from "@/lib/portfolio-content";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

export default function SkillsSection() {
  return (
    <SectionWrapper id="skills" className="bg-white">
      <SectionHeading
        title="Skills & Technologies"
        subtitle="The tools and technologies I work with every day"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
      >
        {skills.map((skill) => {
          const colorClass = getSkillColor(skill);
          const brandColor = getSkillBrandColor(skill);
          const isRestApi = isRestApiSkill(skill);

          return (
            <motion.div
              key={skill}
              variants={cardVariants}
              whileHover={{
                scale: 1.08,
                y: -4,
                transition: { type: "spring", stiffness: 400, damping: 17 },
              }}
              className="group relative bg-white rounded-2xl border border-slate-100 p-4 flex flex-col items-center gap-3 shadow-sm hover:shadow-lg transition-all duration-300 card-glow cursor-default overflow-hidden"
            >
              {/* Subtle brand-colored background glow on hover */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${colorClass} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />

              {/* Icon container — white bg so brand colors render properly */}
              <div className="relative z-10 w-14 h-14 rounded-2xl bg-white border border-slate-100 shadow-sm group-hover:shadow-md flex items-center justify-center transition-shadow duration-300">
                {isRestApi ? (
                  <ArrowsRightLeftIcon className="w-7 h-7" style={{ color: brandColor }} />
                ) : (
                  (() => {
                    const SiIcon = skillIconMap[skill] as React.ComponentType<{ color?: string; size?: number }>;
                    return <SiIcon color={brandColor} size={28} />;
                  })()
                )}
              </div>

              {/* Skill name */}
              <span className="relative z-10 text-slate-700 font-semibold text-sm text-center leading-tight">
                {skill}
              </span>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Bottom tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-center text-slate-400 text-sm mt-10"
      >
        Always learning and expanding my skill set
      </motion.p>
    </SectionWrapper>
  );
}
