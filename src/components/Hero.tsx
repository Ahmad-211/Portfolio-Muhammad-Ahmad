import React, { forwardRef, lazy, Suspense, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail, ArrowRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { Typewriter } from './animations/Typewriter';
import { FadeIn } from './animations/FadeIn';

const EarthCanvas = lazy(() => import('./EarthCanvas'));

interface HeroProps extends React.HTMLAttributes<HTMLElement> {}

const Hero = forwardRef<HTMLElement, HeroProps>(({ className = '', ...props }, ref) => {
  const scrollToContact = useCallback(() => {
    const element = document.querySelector('#contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const socialLinks = [
    {
      icon: <Github className="h-5 w-5" />,
      url: 'https://github.com/Ahmad-211',
      label: 'GitHub',
    },
    {
      icon: <Linkedin className="h-5 w-5" />,
      url: 'https://www.linkedin.com/in/muhammad-ahmad-716416353',
      label: 'LinkedIn',
    },
    {
      icon: <Mail className="h-5 w-5" />,
      url: 'mailto:ahmaddnadeem150@gmail.com',
      label: 'Email',
    },
  ];

  return (
    <section
      id="home"
      ref={ref}
      className={`relative min-h-screen overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 ${className}`}
      {...props}
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.12),transparent_30%)]" />
        <div className="absolute inset-0 bg-grid-white/[0.02]" />
        <div className="absolute top-20 left-10 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      <div className="container mx-auto px-6 md:px-10 lg:px-16 py-20 md:py-24 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Left Content */}
          <div className="max-w-3xl">
            <FadeIn direction="up" delay={0.1}>
              <div className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs sm:text-sm font-medium text-primary">
                Open to Full-Time Roles • Full Stack • SQA • AI/ML
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.2}>
              <div className="mb-4 text-sm sm:text-base font-mono text-primary">
                <Typewriter text="Hi, my name is" speed={50} />
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.3}>
              <h1 className="mb-4 text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                <span className="bg-gradient-to-r from-blue-500 via-indigo-400 to-fuchsia-500 bg-clip-text text-transparent">
                  Muhammad
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-500 via-indigo-400 to-fuchsia-500 bg-clip-text text-transparent">
                  Ahmad.
                </span>
              </h1>
            </FadeIn>

            <FadeIn direction="up" delay={0.4}>
              <h2 className="mb-6 max-w-2xl text-2xl font-semibold leading-tight text-foreground/85 sm:text-3xl lg:text-5xl">
                I build scalable web & AI solutions.
              </h2>
            </FadeIn>

            <FadeIn direction="up" delay={0.5}>
              <p className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                I'm a full-stack developer and final-year Computer Science student at FAST NUCES,
                skilled in MERN stack, Django, automation testing, and AI/ML with a focus on NLP
                and Generative AI. I enjoy building high-quality, intelligent software solutions
                and I'm currently seeking full-time opportunities in Full Stack Development, SQA,
                and AI/ML.
              </p>
            </FadeIn>

            <FadeIn direction="up" delay={0.6}>
              <div className="mt-8 flex flex-wrap gap-3">
                {['React', 'Next.js', 'Django', 'Node.js', 'Python', 'Cypress', 'AI/ML'].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border/60 bg-background/60 px-4 py-2 text-sm text-muted-foreground backdrop-blur-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.7}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Button
                  onClick={scrollToContact}
                  size="lg"
                  className="group px-7 py-6 text-sm sm:text-base"
                >
                  Get In Touch
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>

                <Button
                  variant="outline"
                  asChild
                  size="lg"
                  className="px-7 py-6 text-sm sm:text-base"
                >
                  <a href="#projects">View Projects</a>
                </Button>

                <Button
                  variant="secondary"
                  asChild
                  size="lg"
                  className="px-7 py-6 text-sm sm:text-base"
                >
                  <a href="/CV M. Ahmad( Full stack).pdf" target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                  </a>
                </Button>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.8}>
              <div className="mt-8 flex items-center gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-background/50 text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:text-foreground"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right Visual */}
          <FadeIn delay={0.4}>
            <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
              {/* Soft glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 via-purple-500/20 to-pink-500/20 blur-3xl" />

              {/* Optional earth background */}
              <div className="absolute inset-0 opacity-70">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center">
                      <div className="h-14 w-14 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
                    </div>
                  }
                >
                  <EarthCanvas />
                </Suspense>
              </div>

              {/* Image container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="relative z-10"
              >
                <div className="relative h-72 w-72 overflow-hidden rounded-full border-4 border-primary/20 shadow-2xl sm:h-80 sm:w-80 md:h-96 md:w-96">
  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 via-transparent to-purple-500/20" />
  <img
    src="/lovable-uploads/m,.jpeg"
    alt="Portrait of Muhammad Ahmad"
    className="h-full w-full object-cover"
    style={{ objectPosition: 'center 20%' }}
    loading="eager"
    decoding="async"
  />
</div>
                
              </motion.div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';

export default Hero;