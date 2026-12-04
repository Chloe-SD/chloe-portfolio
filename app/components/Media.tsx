import React from "react";
import { Github, Linkedin } from 'lucide-react';

const Media: React.FC = () => {
    return (
        <div className="flex justify-end gap-2">
            <a
                href="https://github.com/Chloe-SD"
                className="rounded-full p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-[var(--accent)]"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chloe's GitHub"
                title="GitHub"
            >
                <Github size={19} aria-hidden="true" />
            </a>
            <a
                href="https://linkedin.com/in/chloe-nibali"
                className="rounded-full p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-[var(--accent)]"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chloe's LinkedIn"
                title="LinkedIn"
            >
                <Linkedin size={19} aria-hidden="true" />
            </a>
            </div>
    );
};

export default Media;