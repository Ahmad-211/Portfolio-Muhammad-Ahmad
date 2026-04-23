'use client';

import { useState, useEffect, useCallback } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { ScrollToTop } from '@/components/ui/scroll-to-top';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

interface NavItem {
  label: string;
  href: string;
  id: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const NAV_ITEMS: NavItem[] = [
  { label: 'Home',     href: '#home',     id: 'home'     },
  { label: 'About',    href: '#about',    id: 'about'    },
  { label: 'Skills',   href: '#skills',   id: 'skills'   },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact',  href: '#contact',  id: 'contact'  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

// ─── Sub-components ───────────────────────────────────────────────────────────

interface NavLinkProps {
  item: NavItem;
  isActive: boolean;
  onClick?: () => void;
  mobile?: boolean;
}

const NavLink = ({ item, isActive, onClick, mobile = false }: NavLinkProps) => (
  <a
    href={item.href}
    onClick={(e) => {
      e.preventDefault();
      scrollToId(item.id);
      onClick?.();
    }}
    className={cn(
      'relative font-medium transition-colors duration-200 select-none',
      mobile
        ? 'block px-4 py-3 rounded-lg text-base'
        : 'px-3 py-2 rounded-md text-sm',
      isActive
        ? 'text-primary'
        : 'text-foreground/65 hover:text-foreground',
      mobile && isActive && 'bg-primary/8',
      mobile && !isActive && 'hover:bg-foreground/5'
    )}
  >
    {item.label}
    {/* Desktop active underline */}
    {!mobile && (
      <span
        className={cn(
          'absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-primary transition-all duration-300',
          isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        )}
        style={{ transformOrigin: 'center' }}
      />
    )}
  </a>
);

// ─── Main Component ───────────────────────────────────────────────────────────

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen]   = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled]       = useState(false);
  const { theme, setTheme, resolvedTheme }  = useTheme();
  const [mounted, setMounted]             = useState(false);

  // Avoid hydration mismatch for theme icon
  useEffect(() => setMounted(true), []);

  // ── Scroll tracking ─────────────────────────────────────────────────────────
  const updateActiveSection = useCallback(() => {
    const scrollY = window.scrollY;
    setIsScrolled(scrollY > 12);

    // Find which section is currently in view
    const OFFSET = 100;
    let current = 'home';

    for (const { id } of NAV_ITEMS) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (scrollY + OFFSET >= el.offsetTop) {
        current = id;
      }
    }

    setActiveSection(current);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    updateActiveSection(); // run once on mount
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, [updateActiveSection]);

  // ── Close mobile menu on resize to desktop ──────────────────────────────────
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setIsMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // ── Theme toggle ─────────────────────────────────────────────────────────────
  const toggleTheme = () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');

  const ThemeIcon = mounted
    ? resolvedTheme === 'dark'
      ? <Sun  className="h-[18px] w-[18px]" />
      : <Moon className="h-[18px] w-[18px]" />
    : <span className="h-[18px] w-[18px]" />; // placeholder to avoid layout shift

  return (
    <>
      {/* ── Header ──────────────────────────────────────────────────────────── */}
      <header
        className={cn(
          'fixed top-0 left-0 w-full z-50 transition-all duration-300',
          'border-b',
          isScrolled
            ? 'bg-background/90 backdrop-blur-md border-border/40 shadow-sm'
            : 'bg-transparent border-transparent'
        )}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-[4.5rem]">

            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollToId('home'); }}
              className="text-2xl font-extrabold bg-gradient-to-r from-primary via-accent to-foreground bg-clip-text text-transparent tracking-tight shrink-0 hover:opacity-90 transition-opacity"
            >
              Ahmad
            </a>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => (
                <NavLink key={item.id} item={item} isActive={activeSection === item.id} />
              ))}
              {/* Resume button on desktop */}
              <Button
                size="sm"
                variant="secondary"
                className="ml-4"
                onClick={() => window.open('/CV M. Ahmad( Full stack).pdf', '_blank')}
              >
                Resume
              </Button>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1">
              {/* Theme toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
                className="text-foreground/65 hover:text-foreground hover:bg-foreground/5"
              >
                {ThemeIcon}
              </Button>

              {/* Mobile hamburger */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-foreground/65 hover:text-foreground hover:bg-foreground/5"
                onClick={() => setIsMobileOpen((prev) => !prev)}
                aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMobileOpen}
                aria-controls="mobile-menu"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isMobileOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0,   opacity: 1 }}
                      exit={{   rotate:  90,  opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <X className="h-5 w-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="open"
                      initial={{ rotate: 90,  opacity: 0 }}
                      animate={{ rotate: 0,   opacity: 1 }}
                      exit={{   rotate: -90,  opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Menu className="h-5 w-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </div>
          </div>
        </div>

        {/* ── Mobile menu ───────────────────────────────────────────────────── */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              id="mobile-menu"
              key="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0  }}
              exit={{   opacity: 0, y: -8  }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className="md:hidden bg-background/95 backdrop-blur-md border-t border-border/30 shadow-lg"
            >
              <nav
                className="container mx-auto px-4 py-3 flex flex-col gap-1"
                aria-label="Mobile navigation"
              >
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.id}
                    item={item}
                    isActive={activeSection === item.id}
                    mobile
                    onClick={() => setIsMobileOpen(false)}
                  />
                ))}
                {/* Resume button in mobile menu */}
                <Button
                  size="sm"
                  variant="secondary"
                  className="mt-2 w-full"
                  onClick={() => {
                    window.open('/CV M. Ahmad( Full stack).pdf', '_blank');
                    setIsMobileOpen(false);
                  }}
                >
                  Resume
                </Button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Spacer so page content clears the fixed header */}
      <div className="h-16 md:h-[4.5rem]" aria-hidden="true" />

      <ScrollToTop />
    </>
  );
};

export default Navbar;