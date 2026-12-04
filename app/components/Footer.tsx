
import React from 'react';
import { ChevronUp } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-6">
      <div className="section-wrap flex flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
        <p>© {new Date().getFullYear()} Chloe Nibali <span className="mx-2 text-slate-700">/</span> Built with curiosity</p>
        <a
          href="#home"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          Back to top <ChevronUp size={15} aria-hidden />
        </a>
      </div>
    </footer>
  );
};

export default Footer;