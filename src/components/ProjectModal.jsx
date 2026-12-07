import { useEffect } from "react";
import { X, ExternalLink, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa";

/**
 * Interactive modal displaying full project preview, tech tags, and live/source links.
 */
export default function ProjectModal({ project, onClose, onSelectTech }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f2454]/60 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="animate-modal-in relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-orange-100 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-orange-400 text-[#1f2454] hover:text-white p-2 rounded-full shadow-md transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Preview */}
        <div className="h-60 sm:h-72 bg-gradient-to-br from-[#fde2e4] to-[#fad2e1] flex items-center justify-center p-4 shrink-0">
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            className={`w-full h-full object-contain ${project.imagePosition || ""}`}
          />
        </div>

        {/* Details Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-600">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#1f2454] text-white">
                <Sparkles className="w-3.5 h-3.5 text-orange-300" />
                Featured Project
              </span>
            )}
          </div>

          <h3
            id="modal-project-title"
            className="text-2xl sm:text-3xl font-bold text-[#1f2454]"
          >
            {project.title}
          </h3>

          <p className="text-gray-600 leading-relaxed text-base">
            {project.description}
          </p>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Tech Stack (click any tag to filter)
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <button
                  key={tech}
                  type="button"
                  onClick={() => {
                    onSelectTech(tech);
                    onClose();
                  }}
                  className="bg-[#fdf5f3] hover:bg-orange-400 hover:text-white text-[#1f2454] px-3 py-1.5 rounded-xl text-xs font-semibold border border-orange-100 transition-colors cursor-pointer"
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-orange-100">
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-orange-400 hover:bg-orange-500 text-white font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                {project.liveDemoLabel || "Live Demo"}
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1f2454] hover:bg-[#2d3475] text-white font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-all"
              >
                <FaGithub className="w-4 h-4" />
                View Source
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
