import { Card, CardContent } from '@/components/ui/card';
import SectionReveal from './SectionReveal';
import { GraduationCap, Code2, BrainCircuit, School, Laptop, Rocket, TestTube } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: GraduationCap,
      title: 'Education',
      description:
        'Final-year BSCS student at FAST NUCES (CGPA: 3.30/4.0) with strong foundations in programming, algorithms, software design, and problem solving.',
    },
    {
      icon: Code2,
      title: 'Full-Stack Development',
      description:
        'Experienced in MERN stack, Django, FastAPI, and Firebase — building responsive, scalable web applications with clean and efficient code.',
    },
    {
      icon: TestTube,
      title: 'SQA & Automation',
      description:
        'Proficient in automation testing with Cypress, Playwright, and Selenium — ensuring software quality through end-to-end, API, and regression testing.',
    },
    {
      icon: BrainCircuit,
      title: 'AI & Machine Learning',
      description:
        'Focused on NLP, Generative AI, RAG systems, and fine-tuned models — turning AI research into practical, intelligent software solutions.',
    },
  ];

  // Timeline data for the journey section
  const timeline = [
    {
      icon: School,
      title: 'FAST NUCES (BSCS)',
      period: 'Aug 2022 – June 2026',
      description:
        'Building a strong foundation in computer science, software engineering, algorithms, and system design with a CGPA of 3.30/4.0.',
    },
    {
      icon: Laptop,
      title: 'Evalon — QA Intern',
      period: 'May 2025 – July 2025',
      description:
        'Developed end-to-end automation tests using Cypress and Playwright, conducted API testing, and automated regression test suites.',
    },
    {
      icon: Rocket,
      title: 'Future Goals',
      period: '2025 and Beyond',
      description:
        'Growing into a versatile software engineer contributing to full-stack development, quality assurance, and AI-powered solutions that make an impact.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs sm:text-sm font-medium text-primary mb-5">
              About Me
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              About the <span className="hero-text">developer</span> behind the work
            </h2>

            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              I'm a full-stack developer and final-year Computer Science student at FAST NUCES,
              experienced in MERN stack, Django, automation testing, and AI/ML — passionate about
              building scalable, high-quality, and intelligent software solutions.
            </p>
          </div>
        </SectionReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {highlights.map((item, index) => (
            <SectionReveal key={index} delay={index * 180}>
              <Card className="glass-card hover:scale-[1.02] hover:shadow-xl transition-all duration-300 h-full">
                <CardContent className="p-7 text-center h-full flex flex-col justify-start">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-5 tech-glow">
                    <item.icon size={30} className="text-primary" />
                  </div>
                    <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-7">{item.description}</p>
                </CardContent>
              </Card>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={600}>
          <div className="max-w-4xl mx-auto">
            <Card className="glass-card border border-border/50 shadow-lg">
              <CardContent className="p-8 md:p-10">
                <h3 className="text-2xl md:text-3xl font-semibold mb-6 text-center">
                  My Journey
                </h3>

                <div className="space-y-6">
                  {timeline.map((entry, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                        <entry.icon size={20} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold">{entry.title}</h4>
                        <p className="text-sm text-muted-foreground">{entry.period}</p>
                        <p className="text-muted-foreground mt-1">{entry.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};

export default About;