"use client";

import { motion } from "framer-motion";
import {
  BriefcaseIcon,
  CalendarIcon,
  DevicePhoneMobileIcon,
} from "@heroicons/react/24/outline";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/lib/portfolio-content";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const companyColors = [
  "from-blue-500 to-cyan-500",
  "from-indigo-500 to-purple-500",
  "from-purple-500 to-pink-500",
];

export default function ExperienceSection() {
  return (
    <SectionWrapper id="experience" className="bg-slate-50">
      <SectionHeading
        title="Work Experience"
        subtitle="My professional journey and the companies I've worked with"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="relative"
      >
        {/* Vertical timeline line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 timeline-line md:-translate-x-0.5 hidden sm:block" />

        <div className="space-y-8">
          {experience.map((job, index) => {
            const isEven = index % 2 === 0;
            const colorClass = companyColors[index % companyColors.length];

            return (
              <motion.div
                key={job.company}
                variants={itemVariants}
                className={`relative flex flex-col sm:flex-row gap-6 ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="hidden sm:flex absolute left-6 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-4 border-white bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg z-10 top-8" />

                {/* Spacer for alternating layout on desktop */}
                <div className="hidden md:block flex-1" />

                {/* Card */}
                <motion.div
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="flex-1 ml-12 sm:ml-16 md:ml-0 md:max-w-[calc(50%-2rem)] bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg card-glow transition-all duration-300 overflow-hidden"
                >
                  {/* Card top gradient bar */}
                  <div className={`h-1.5 bg-gradient-to-r ${colorClass}`} />

                  <div className="p-6">
                    {/* Company & period */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorClass} flex items-center justify-center flex-shrink-0 shadow-md`}>
                          <BriefcaseIcon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 leading-tight">
                            {job.company}
                          </h3>
                          <p className="text-indigo-600 font-semibold text-sm">{job.role}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                        <CalendarIcon className="w-3.5 h-3.5" />
                        {job.period}
                      </div>
                    </div>

                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      {job.description}
                    </p>

                    {/* Tech stack */}
                    <div className="mb-3">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">
                        Technologies
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {job.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100 px-2.5 py-1 rounded-lg"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Mobile technologies */}
                    {job.mobile.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                          <DevicePhoneMobileIcon className="w-3.5 h-3.5" />
                          Mobile Development
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {job.mobile.map((tech) => (
                            <span
                              key={tech}
                              className="inline-flex items-center text-xs font-medium bg-purple-50 text-purple-700 border border-purple-100 px-2.5 py-1 rounded-lg"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
