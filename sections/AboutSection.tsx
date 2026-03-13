"use client";

import { motion } from "framer-motion";
import {
  MapPinIcon,
  EnvelopeIcon,
  PhoneIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { about, social } from "@/lib/portfolio-content";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const infoItems = [
  {
    icon: MapPinIcon,
    label: "Location",
    value: about.location,
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: GitHubIcon,
    label: "GitHub",
    value: "github.com/ivanray0203",
    href: social.github,
    color: "from-slate-600 to-slate-900",
  },
  {
    icon: EnvelopeIcon,
    label: "Email",
    value: about.email,
    href: `mailto:${about.email}`,
    color: "from-indigo-500 to-purple-500",
  },
  {
    icon: PhoneIcon,
    label: "Phone",
    value: about.phone,
    href: `tel:${about.phone}`,
    color: "from-purple-500 to-pink-500",
  },
];

export default function AboutSection() {
  return (
    <SectionWrapper id="about" className="bg-slate-50">
      <SectionHeading
        title="About Me"
        subtitle="Get to know me a little better"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
      >
        {/* Left: Bio */}
        <motion.div variants={itemVariants} className="space-y-6">
          {/* Avatar placeholder */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
              <UserCircleIcon className="w-10 h-10 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Ivan Ray F. Antonio</h3>
              <p className="text-indigo-600 font-medium">Full Stack Web Developer</p>
            </div>
          </div>

          <p className="text-slate-600 text-lg leading-relaxed">{about.bio}</p>

          <p className="text-slate-600 leading-relaxed">
            With over 6 years of professional experience, I&apos;ve worked across multiple companies
            building robust web applications using modern technologies. I&apos;m always eager to tackle
            new challenges and contribute to impactful projects.
          </p>

          {/* Decorative code snippet */}
          <div className="bg-slate-900 rounded-2xl p-5 font-mono text-sm border border-slate-700">
            <div className="flex gap-2 mb-3">
              <span className="w-3 h-3 bg-red-500 rounded-full" />
              <span className="w-3 h-3 bg-yellow-500 rounded-full" />
              <span className="w-3 h-3 bg-green-500 rounded-full" />
            </div>
            <div className="text-slate-400">
              <span className="text-purple-400">const</span>{" "}
              <span className="text-blue-300">developer</span>{" "}
              <span className="text-white">=</span>{" "}
              <span className="text-yellow-300">{"{"}</span>
            </div>
            <div className="pl-4 text-slate-400">
              <span className="text-green-300">name</span>
              <span className="text-white">: </span>
              <span className="text-orange-300">&quot;Ivan Ray F. Antonio&quot;</span>
              <span className="text-white">,</span>
            </div>
            <div className="pl-4 text-slate-400">
              <span className="text-green-300">role</span>
              <span className="text-white">: </span>
              <span className="text-orange-300">&quot;Full Stack Developer&quot;</span>
              <span className="text-white">,</span>
            </div>
            <div className="pl-4 text-slate-400">
              <span className="text-green-300">passion</span>
              <span className="text-white">: </span>
              <span className="text-orange-300">&quot;Building great apps&quot;</span>
            </div>
            <div className="text-yellow-300">{"}"}</div>
          </div>
        </motion.div>

        {/* Right: Info cards */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 gap-4">
          {infoItems.map((item) => {
            const Icon = item.icon;
            const content = (
              <div className="flex items-center gap-4 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm card-glow transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-md`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-slate-800 font-semibold">{item.value}</p>
                </div>
              </div>
            );

            return item.href ? (
              <motion.a
                key={item.label}
                href={item.href}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                {content}
              </motion.a>
            ) : (
              <motion.div
                key={item.label}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                {content}
              </motion.div>
            );
          })}

          {/* Additional highlight card */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-5 text-white shadow-lg shadow-indigo-500/25"
          >
            <p className="text-indigo-100 text-sm font-medium mb-1">Currently available for</p>
            <p className="text-white font-bold text-lg">Full-time or Freelance Projects</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-indigo-100 text-sm">Open to opportunities</span>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
