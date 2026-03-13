"use client";

import { motion } from "framer-motion";
import { CheckBadgeIcon } from "@heroicons/react/24/outline";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { trainings } from "@/lib/portfolio-content";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const trainingColors = [
  "from-blue-500 to-cyan-500",
  "from-indigo-500 to-purple-500",
  "from-purple-500 to-pink-500",
  "from-orange-500 to-amber-500",
];

export default function TrainingsSection() {
  return (
    <SectionWrapper id="trainings" className="bg-slate-50">
      <SectionHeading
        title="Trainings & Certifications"
        subtitle="Professional development and certifications I've earned"
      />

      <div className="max-w-3xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {trainings.map((training, index) => {
            const colorClass = trainingColors[index % trainingColors.length];

            return (
              <motion.div
                key={training}
                variants={itemVariants}
                whileHover={{
                  scale: 1.03,
                  y: -2,
                  transition: { type: "spring", stiffness: 400, damping: 20 },
                }}
                className="flex items-center gap-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md card-glow transition-all duration-300 p-5"
              >
                {/* Badge icon */}
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${colorClass} flex items-center justify-center flex-shrink-0 shadow-md`}
                >
                  <CheckBadgeIcon className="w-6 h-6 text-white" />
                </div>

                {/* Training name */}
                <div className="flex-1 min-w-0">
                  <p className="text-slate-800 font-semibold text-sm leading-tight">
                    {training}
                  </p>
                  <p className="text-slate-400 text-xs mt-0.5">Certified</p>
                </div>

                {/* Verified check */}
                <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${colorClass} flex items-center justify-center flex-shrink-0 opacity-70`}>
                  <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center text-slate-400 text-sm mt-8"
        >
          Continuously investing in professional development and skill enhancement
        </motion.p>
      </div>
    </SectionWrapper>
  );
}
