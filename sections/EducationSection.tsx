"use client";

import { motion } from "framer-motion";
import { AcademicCapIcon, CalendarIcon, MapPinIcon } from "@heroicons/react/24/outline";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { education } from "@/lib/portfolio-content";

export default function EducationSection() {
  return (
    <SectionWrapper id="education" className="bg-white">
      <SectionHeading
        title="Education"
        subtitle="My academic background and qualifications"
      />

      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="bg-white rounded-2xl border border-slate-100 shadow-md hover:shadow-xl card-glow transition-all duration-300 overflow-hidden"
        >
          {/* Top accent bar */}
          <div className="h-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600" />

          <div className="p-8">
            <div className="flex flex-col sm:flex-row items-start gap-5">
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg flex-shrink-0">
                <AcademicCapIcon className="w-9 h-9 text-white" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900 mb-1 leading-tight">
                  {education.degree}
                </h3>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3">
                  <div className="flex items-center gap-2 text-slate-600">
                    <MapPinIcon className="w-4 h-4 text-indigo-500" />
                    <span className="font-semibold">{education.school}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <CalendarIcon className="w-4 h-4" />
                    <span>{education.period}</span>
                  </div>
                </div>

                {/* Decorative chips */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Information Technology", "Software Development", "Computer Science"].map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="mt-6 pt-6 border-t border-slate-100">
              <p className="text-slate-500 text-sm leading-relaxed">
                Completed a four-year program focusing on software development, database management,
                networking, and information systems, building a strong foundation for a career in
                web development.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
