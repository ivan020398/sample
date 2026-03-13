import { footer, social } from "@/lib/portfolio-content";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo / Name */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">
              {footer.name.charAt(0)}
            </div>
            <span className="text-white font-semibold">{footer.name}</span>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {["hero", "about", "skills", "experience", "education", "contact"].map((section) => (
              <a
                key={section}
                href={`#${section}`}
                className="text-slate-400 text-sm hover:text-indigo-400 transition-colors duration-200 capitalize"
              >
                {section === "hero" ? "Home" : section.charAt(0).toUpperCase() + section.slice(1)}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-slate-500 text-sm">
            {footer.name}{" "}
            <span className="text-indigo-400">&copy;</span>{" "}
            {footer.year}
          </p>
        </div>

        {/* Bottom divider line */}
        <div className="mt-6 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs">
            Built with{" "}
            <span className="text-indigo-400">Next.js</span>,{" "}
            <span className="text-purple-400">TailwindCSS</span> &{" "}
            <span className="text-blue-400">Framer Motion</span>
          </p>
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-xs font-medium transition-colors duration-200 group"
          >
            <GitHubIcon className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
            github.com/ivanray0203
          </a>
        </div>
      </div>
    </footer>
  );
}
