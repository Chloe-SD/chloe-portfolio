// ProjectModal.jsx - With outside click to close
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Github,
  ExternalLink
} from "lucide-react";
import { useFocusTrap } from "../../utils/useFocusTrap"; // Custom hook for focus trapping
import { Project } from "./project";

type ProjectModalProps = {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
};
const ProjectModal = ({ project, isOpen, onClose }: ProjectModalProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const modalContentRef = useRef<HTMLDivElement>(null);

  // Handle outside clicks
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        modalContentRef.current &&
        !modalContentRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    }

    // Only add listener if the modal is open
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      // Add escape key functionality too
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") onClose();
      });
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      //document.removeEventListener("keydown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Focus trap for accessibility
  useFocusTrap(modalContentRef, isOpen);

  if (!isOpen) return null;

  const {
    title,
    subtitle,
    description,
    images,
    techStack,
    challenges,
    lessons,
    githubUrl,
    liveUrl
  } = project;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div
        ref={modalContentRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
        tabIndex={-1}
        className="surface-card relative max-h-[90vh] w-full max-w-4xl overflow-y-auto"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex items-center justify-center rounded-full border border-white/15 bg-slate-950/80 p-2 text-white transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Image gallery */}
        {images && images.length > 0 && (
          <div className="relative w-full">
            <div className="aspect-video relative">
              <Image
                src={images[currentImageIndex]}
                alt={`${title} screenshot ${currentImageIndex + 1}`}
                fill
                sizes="(max-width: 1536px) 100vw, 1536px"
                className="object-contain"
                priority
              />
            </div>

            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 
                           bg-black bg-opacity-50 hover:bg-opacity-70 text-white 
                           p-2 rounded-full"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={nextImage}
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 
                           bg-black bg-opacity-50 hover:bg-opacity-70 text-white 
                           p-2 rounded-full"
                >
                  <ChevronRight size={24} />
                </button>

                {/* Image indicator */}
                <div
                  className="absolute bottom-2 left-1/2 transform -translate-x-1/2 
                              flex space-x-2"
                >
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImageIndex(i)}
                      aria-hidden="true"
                      tabIndex={-1}
                      className={`w-2 h-2 rounded-full ${
                        i === currentImageIndex ? "bg-white" : "bg-gray-500"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          <div className="mb-6">
            <h2 id="modal-title" className="text-2xl font-bold text-white">
              {title}
            </h2>
            <p id="modal-desc" className="text-[var(--blue)]">
              {subtitle}
            </p>
          </div>

          <p className="text-gray-200 mb-6">{description}</p>

          {/* Tech Stack */}
          {techStack && techStack.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-2">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-slate-800 text-gray-200 px-3 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Challenges */}
          {challenges && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-2">
                Challenges
              </h3>
              <p className="text-gray-300">{challenges}</p>
            </div>
          )}

          {/* Lessons Learned */}
          {lessons && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-2">
                What I Learned
              </h3>
              <p className="text-gray-300">{lessons}</p>
            </div>
          )}

          {/* Links */}
          <div className="flex flex-wrap gap-4 mt-8">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-white transition-colors hover:border-white/30 hover:bg-white/5"
              >
                <Github size={18} /> GitHub Repo
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-slate-950 transition-colors hover:bg-white"
              >
                <ExternalLink size={18} /> View Live
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
