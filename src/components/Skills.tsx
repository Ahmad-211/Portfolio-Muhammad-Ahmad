import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SectionReveal from './SectionReveal';
import {
  Code2,
  Database,
  Wrench,
  BrainCircuit,
  LayoutTemplate,
  ServerCog,
  CheckCircle,
  Lightbulb,
  Target,
  TestTube,
} from 'lucide-react';

const Skills = () => {
  // Technical and professional skill categories from CV
  const skillCategories = [
    {
      icon: Code2,
      title: 'Programming Languages',
      description:
        'Proficient in multiple programming languages for web, systems, and AI development.',
      skills: ['C', 'C#', 'C++', 'Python', 'Java', 'JavaScript', 'SQL'],
    },
    {
      icon: LayoutTemplate,
      title: 'Frontend Development',
      description:
        'Building responsive, modern, and user‑friendly interfaces with clean design systems.',
      skills: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS', 'TypeScript'],
    },
    {
      icon: ServerCog,
      title: 'Backend Development',
      description:
        'Creating scalable backend logic, REST APIs, authentication flows, and server‑side functionality.',
      skills: ['Node.js', 'Express.js', 'Django', 'FastAPI', 'Firebase', 'RESTful APIs'],
    },
    {
      icon: Database,
      title: 'Databases',
      description:
        'Working with relational and document‑based databases for efficient storage and querying.',
      skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Database Design'],
    },
    {
      icon: BrainCircuit,
      title: 'AI & Machine Learning',
      description:
        'Building intelligent solutions with NLP, Generative AI, fine-tuned models, and RAG systems.',
      skills: ['NLP', 'Generative AI', 'Fine Tuning', 'Model Evaluation', 'PyTorch', 'RAG'],
    },
    {
      icon: TestTube,
      title: 'Automation Testing',
      description:
        'Ensuring software quality through end-to-end, API, and regression testing with modern frameworks.',
      skills: ['Cypress', 'Playwright', 'Selenium', 'JUnit', 'API Testing', 'Regression Testing'],
    },
    {
      icon: Wrench,
      title: 'Tools & Workflow',
      description:
        'Using modern development tools for collaboration, testing, debugging, and deployment workflows.',
      skills: ['Git', 'GitHub', 'VS Code', 'Eclipse', 'Postman', 'NPM'],
    },
  ];

  // Summary items with icons to enhance the final section
  const summaryItems = [
    {
      icon: CheckCircle,
      title: 'Core Strength',
      description:
        'Building full‑stack applications with MERN, Django, and ensuring quality through automation testing.',
    },
    {
      icon: Lightbulb,
      title: 'What I Enjoy Most',
      description:
        'Turning ideas into real products through clean code, intelligent AI solutions, and continuous learning.',
    },
    {
      icon: Target,
      title: 'Current Focus',
      description:
        'Full‑stack development, SQA automation, AI/ML applications, and production‑ready software engineering.',
    },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <div className="inline‑flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs sm:text-sm font-medium text-primary mb-5">
              Skills & Technologies
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              The <span className="hero-text">stack</span> behind my work
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A comprehensive set of technologies and skills I use to build modern web
              applications, automation test suites, and practical AI-driven projects.
            </p>
          </div>
        </SectionReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <SectionReveal key={index} delay={index * 120}>
              <Card className="glass-card hover:scale-[1.02] hover:shadow-xl transition-all duration-300 h-full border border-border/50">
                <CardContent className="p-7 h-full flex flex-col">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5 tech-glow">
                    <category.icon size={26} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{category.title}</h3>
                  <p className="text-sm text-muted-foreground leading-6 mb-5">
                    {category.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="secondary"
                        className="rounded-full px-3 py-1 text-xs border border-border/50 bg-background/60 text-muted-foreground hover:text-foreground transition-colors cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={700}>
          <div className="mt-16 max-w-5xl mx-auto">
            <Card className="glass-card border border-border/50 shadow-lg">
              <CardContent className="p-8 md:p-10">
                <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
                  {summaryItems.map((item, index) => (
                    <div key={index} className="flex flex-col items-center md:items-start">
                      <div className="mb-3 w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                        <item.icon size={20} />
                      </div>
                      <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                      <p className="text-muted-foreground leading-7">
                        {item.description}
                      </p>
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

export default Skills;