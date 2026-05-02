import { Link, useLocation } from "react-router-dom";
import { Mail, Menu, Facebook, Instagram, Linkedin } from "lucide-react";
import React, { useState } from "react";
import { getSiteSettings } from "../lib/content";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const siteSettings = getSiteSettings();

  const navLinks = [
    { name: "About", path: "/about" },
    { name: "Priorities", path: "/priorities" },
    { name: "CV", path: "/cv" },
    { name: "Q&A", path: "/qa" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-primary focus:text-white focus:px-6 focus:py-3 focus:rounded-lg"
      >
        Skip to main content
      </a>

      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-outline-variant/30">
        <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
          <Link
            to="/"
            aria-label={`${siteSettings.name} Home`}
            aria-current={location.pathname === "/" ? "page" : undefined}
            className="text-lg font-bold tracking-tighter text-primary focus:ring-2 focus:ring-primary focus:outline-none rounded"
          >
            {siteSettings.name}
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center space-x-8 font-headline font-medium text-sm tracking-wide list-none">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  aria-current={location.pathname === link.path ? "page" : undefined}
                  className={`${
                    location.pathname === link.path
                      ? "text-primary border-b-2 border-primary pb-1"
                      : "text-on-surface-variant hover:text-primary transition-colors"
                  } focus:ring-2 focus:ring-primary focus:outline-none`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center space-x-4">
            <button
              className="md:hidden text-on-surface focus:outline-none focus:ring-4 focus:ring-primary/20 p-2 rounded-lg"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              <Menu size={24} aria-hidden="true" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-outline-variant/30 overflow-hidden">
            <ul className="flex flex-col p-6 space-y-4 font-headline font-medium list-none">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    aria-current={location.pathname === link.path ? "page" : undefined}
                    className={`${
                      location.pathname === link.path
                        ? "text-primary font-bold"
                        : "text-on-surface-variant font-medium"
                    } text-lg block w-full py-2 hover:text-primary transition-colors`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      <main id="main-content" className="flex-grow pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer aria-label="Site Footer" className="bg-surface-container py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 border-b border-outline-variant/40 pb-12 mb-12">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">{siteSettings.name}</h2>
              <p className="text-on-surface-variant text-sm font-bold max-w-sm">
                {siteSettings.description}
              </p>
            </div>
            <nav aria-label="Footer Navigation" className="flex flex-wrap gap-8 text-sm font-bold text-on-surface-variant">
              <Link to="/accessibility" className="hover:text-primary transition-colors">Accessibility Statement</Link>
              <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
            </nav>
            <div className="flex gap-4">
              <a
                aria-label={`Send an Email to ${siteSettings.name}`}
                className="w-12 h-12 rounded-full bg-secondary text-primary flex items-center justify-center hover:scale-110 transition-transform focus:ring-4 focus:ring-secondary/40 focus:outline-none"
                href={`mailto:${siteSettings.email}`}
              >
                <Mail size={20} aria-hidden="true" strokeWidth={2} />
              </a>
              <a
                aria-label="Visit Instagram profile"
                className="w-12 h-12 rounded-full bg-secondary text-primary flex items-center justify-center hover:scale-110 transition-transform focus:ring-4 focus:ring-secondary/40 focus:outline-none"
                href="https://www.instagram.com/musheghh/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={20} aria-hidden="true" strokeWidth={2} />
              </a>
              <a
                aria-label="Visit Facebook profile"
                className="w-12 h-12 rounded-full bg-secondary text-primary flex items-center justify-center hover:scale-110 transition-transform focus:ring-4 focus:ring-secondary/40 focus:outline-none"
                href="https://www.facebook.com/musheghh"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook size={20} aria-hidden="true" strokeWidth={2} />
              </a>
              <a
                aria-label="Visit LinkedIn profile"
                className="w-12 h-12 rounded-full bg-secondary text-primary flex items-center justify-center hover:scale-110 transition-transform focus:ring-4 focus:ring-secondary/40 focus:outline-none"
                href="https://www.linkedin.com/in/musheghh"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={20} aria-hidden="true" strokeWidth={2} />
              </a>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-on-surface-variant font-medium">
              © {new Date().getFullYear()} {siteSettings.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-bold tracking-tighter bg-primary/10 text-primary border border-primary/30 px-3 py-1 rounded">
                WCAG 2.1 AA Compliant
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
