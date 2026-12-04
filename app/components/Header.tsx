'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import Media from './Media';

// Constants used for navigation and sections
const sections = ['home', 'projects', 'skills', 'about', 'contact'];

const navLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Toolkit" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstFocusableRef = useRef<HTMLAnchorElement>(null);

  // Scroll detection for active section and compact mode
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle body scroll lock and focus trap when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      // Focus first link when menu opens
      setTimeout(() => firstFocusableRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  // Focus trap - keep focus inside menu when open
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Focus trap
      if (e.key === 'Tab' && menuRef.current) {
        const focusableElements = menuRef.current.querySelectorAll(
          'a[href], button:not([disabled])'
        );
        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
      // Escape key
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  // Click outside to close menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        menuRef.current &&
        buttonRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
        buttonRef.current?.focus(); // Return focus to button
      }
    };

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  interface NavLinkProps {
    href: string;
    children: React.ReactNode;
    isFirst?: boolean;
  }

  // Desktop Navigation Link
  const DesktopNavLink: React.FC<NavLinkProps> = ({ href, children }) => (
    <a
      href={href}
      className={`rounded-full px-3 py-2 text-sm font-medium transition-colors
        ${activeSection === href.slice(1) ? 'bg-white/10 text-[var(--accent)]' : 'text-slate-300 hover:text-white'}`}
    >
      {children}
    </a>
  );

  // Mobile Navigation Link with ref for first item
  const MobileNavLink: React.FC<NavLinkProps> = ({ href, children, isFirst }) => (
    <a
      ref={isFirst ? firstFocusableRef : null}
      href={href}
      className={`block w-full rounded-xl px-5 py-4 text-lg font-medium transition-colors
        ${activeSection === href.slice(1) 
          ? 'text-[var(--accent)] bg-white/5'
          : 'text-slate-200 hover:text-white hover:bg-white/5'
        }`}
      onClick={() => setIsMenuOpen(false)}
      tabIndex={isMenuOpen ? 0 : -1}
    >
      {children}
    </a>
  );

  return (
    <>
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="absolute left-2 top-2 z-[100] bg-fuchsia-700 text-white px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-fuchsia-400
          sr-only focus:not-sr-only"
        tabIndex={0}
      >
        Skip to main content
      </a>
      
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#090d12]/80 py-3 backdrop-blur-xl">
        <div className="section-wrap flex items-center justify-between gap-5">
          {/* Logo */}
          <a
            href="#home"
            className="group inline-flex items-center gap-3"
            onClick={(event) => {
              event.preventDefault();
              scrollToTop();
            }}
            aria-label="Chloe Nibali, back to top"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent)] font-display text-sm font-bold text-slate-950 transition-transform group-hover:rotate-[-8deg]">
              CN
            </span>
            <span className="font-display text-base font-semibold tracking-tight text-white sm:text-lg">
              Chloe Nibali<span className="ml-1 text-[var(--accent)]">.</span>
            </span>
          </a>
          
          {/* Mobile Menu Button */}
          <button 
            ref={buttonRef}
            className="rounded-xl border border-white/10 p-2 text-white transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:block" aria-label="Main navigation">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <DesktopNavLink href={link.href}>{link.label}</DesktopNavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop Social Media */}
          <div className="hidden md:block">
            <Media />
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay - Separate component for better performance */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu */}
      <nav
        ref={menuRef}
        id="mobile-menu"
        className={`fixed inset-x-0 top-[4.1rem] z-40 border-b border-white/10 bg-[#0c1218]/95 px-4 py-4 shadow-2xl backdrop-blur-xl transition-all duration-300 md:hidden
          ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0 pointer-events-none'}`}
        aria-label="Mobile navigation"
        aria-hidden={!isMenuOpen}
      >
        <div className="section-wrap">
          <ul>
            {navLinks.map((link, index) => (
              <li key={link.href}>
                <MobileNavLink href={link.href} isFirst={index === 0}>{link.label}</MobileNavLink>
              </li>
            ))}
          </ul>
          
          {/* Mobile Social Media */}
          <div className="mt-3 border-t border-white/10 px-5 py-4">
            <Media />
          </div>
        </div>
      </nav>

      
    </>
  );
};

export default Header;