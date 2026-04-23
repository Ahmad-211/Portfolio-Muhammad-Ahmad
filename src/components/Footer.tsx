import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  MapPin,
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    {
      icon: <Github size={18} />,
      label: 'GitHub',
      url: 'https://github.com/Ahmad-211',
    },
    {
      icon: <Linkedin size={18} />,
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/muhammad-ahmad-716416353',
    },
    {
      icon: <Mail size={18} />,
      label: 'Email',
      url: 'mailto:ahmaddnadeem150@gmail.com',
    },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-border/40 bg-gradient-to-b from-background to-background/95">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Muhammad Ahmad
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Full-stack developer and final-year Computer Science student focused on
                building modern web applications, automation testing, and AI-powered solutions.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border/50 bg-background/60 text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:text-foreground"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-5"
          >
            <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
            <div className="space-y-3">
              {quickLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="block text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-5"
          >
            <h4 className="text-lg font-semibold text-foreground">Contact Info</h4>

            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Phone size={14} />
                </span>
                <a
                  href="tel:+923160680273"
                  className="leading-6 transition-colors hover:text-primary"
                >
                  +92 316 0680273
                </a>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Mail size={14} />
                </span>
                <a
                  href="mailto:ahmaddnadeem150@gmail.com"
                  className="leading-6 break-all transition-colors hover:text-primary"
                >
                  ahmaddnadeem150@gmail.com
                </a>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MapPin size={14} />
                </span>
                <span className="leading-6">Faisalabad, Pakistan</span>
              </div>
            </div>
          </motion.div>

          {/* Availability */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-5"
          >
            <h4 className="text-lg font-semibold text-foreground">Availability</h4>

            <div className="rounded-2xl border border-border/50 bg-background/40 p-5 backdrop-blur-sm">
              <div className="mb-3 flex items-center text-green-500 font-medium">
                <span className="mr-2 inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
                Open to Full-Time Roles
              </div>

              <p className="text-sm leading-7 text-muted-foreground">
                I'm currently looking for full-time opportunities in full-stack development,
                SQA & automation testing, and AI/ML engineering.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-border/40 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="text-sm text-muted-foreground"
            >
              © {currentYear} Muhammad Ahmad. Built with care and modern web technologies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-sm text-muted-foreground"
            >
              Full Stack • SQA • AI/ML • FAST NUCES
            </motion.div>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;