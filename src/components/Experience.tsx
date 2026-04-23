import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import SectionReveal from './SectionReveal';
import {
  Briefcase,
  CalendarDays,
  CheckCircle,
  UserPlus,
  Award,
} from 'lucide-react';

/**
 * Experience & Achievements section
 *
 * This section highlights Muhammad Ahmad's professional milestones, including his
 * QA Internship at Evalon and Coursera Machine Learning Specialization certification.
 */
const Experience = () => {
  const internship = {
    title: 'QA Intern',
    company: 'Evalon',
    period: 'May 2025 – July 2025',
    description:
      'Completed a QA internship at Evalon, where I developed end-to-end and functional automation tests for web applications and validated backend services through API testing.',
    highlights: [
      'Cypress & Playwright – end-to-end and functional automation testing',
      'API Testing – validated 15+ backend endpoints for reliability',
      'Regression Testing – automated test cases and analysed failures',
      'Debugging – identified and reported application issues efficiently',
      'JavaScript – primary language for automation frameworks',
      'CI/CD – integrated tests into development pipelines',
    ],
    roles: [
      'Full Stack Developer (MERN / Django)',
      'SQA Engineer (Cypress / Playwright / Selenium)',
      'AI/ML Engineer (NLP / Generative AI)',
    ],
    certificateSrc: '/certificates/ahmad_certificate.png',
  };

  const certification = {
    title: 'Machine Learning Specialization',
    provider: 'Coursera',
    topics: [
      'Supervised Learning',
      'Unsupervised Learning',
      'Advanced Learning Algorithms',
    ],
  };

  return (
    <section id="experience" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <div className="inline‑flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs sm:text-sm font-medium text-primary mb-5">
              Experience & Achievements
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Mission <span className="hero-text">Accomplished</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              I'm proud to share professional milestones that shaped my journey and
              demonstrate my commitment to continuous learning and impact.
            </p>
          </div>
        </SectionReveal>

        {/* Internship card */}
        <SectionReveal delay={200}>
          <Card className="glass-card border border-border/50 shadow-lg">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-semibold">
                      {internship.title}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {internship.company} • {internship.period}
                    </p>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8 items-start">
                {/* Description and highlights */}
                <div className="flex flex-col gap-4">
                  <p className="text-muted-foreground leading-7">
                    {internship.description}
                  </p>
                  <ul className="space-y-2">
                    {internship.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle size={18} className="text-primary mt-1" />
                        <span className="text-sm text-muted-foreground leading-6">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4">
                    <h4 className="text-lg font-semibold mb-2 text-foreground">
                      Roles I'm Seeking
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {internship.roles.map((role, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="rounded-full px-3 py-1 text-xs border border-border/50 bg-background/60 text-muted-foreground"
                        >
                          {role}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6">
                  <Button
                    size="sm"
                    variant="outline"
                    aria-label="Scroll to contact section"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Let's Connect
                  </Button>
                  </div>
                </div>
                {/* Certificate image */}
                <div className="w-full md:w-auto">
                <img
                  src={internship.certificateSrc}
                  alt={`${internship.company} Internship Certificate`}
                  loading="lazy"
                  className="rounded-lg shadow-md w-full h-auto object-cover"
                />
                </div>
              </div>
            </CardContent>
          </Card>
        </SectionReveal>

        {/* Certification card */}
        <SectionReveal delay={400}>
          <Card className="glass-card border border-border/50 shadow-lg mt-8">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <Award size={20} />
                </div>
                <div>
                  <CardTitle className="text-2xl font-semibold">
                    {certification.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {certification.provider}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {certification.topics.map((topic, idx) => (
                  <Badge
                    key={idx}
                    variant="secondary"
                    className="rounded-full px-3 py-1 text-xs border border-border/50 bg-background/60 text-muted-foreground"
                  >
                    {topic}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </SectionReveal>
      </div>
    </section>
  );
};

export default Experience;