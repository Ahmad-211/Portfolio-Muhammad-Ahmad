import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import SectionReveal from './SectionReveal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Github, Code } from 'lucide-react';

const ExpandableDescription = ({ text }: { text: string }) => {
  const [expanded, setExpanded] = useState(false);
  return (
    <div>
      <p className={`text-muted-foreground text-sm ${expanded ? '' : 'line-clamp-3'}`}>{text}</p>
      <button
        onClick={() => setExpanded(!expanded)}
        className="text-xs text-primary hover:underline mt-1 font-medium"
      >
        {expanded ? 'Read less' : 'Read more'}
      </button>
    </div>
  );
};

const Projects = () => {
  // Featured projects
  const featuredProjects = [
    {
      title: "NeuroNexus (FYP)",
      description: "An intelligent healthcare platform that enables accurate brain tumor analysis through fine-tuned AI models while streamlining patient access to verified labs and doctors. Simplifies tests and appointment bookings, improves care coordination, and addresses real-world challenges such as cost transparency and timely diagnosis.",
      technologies: ["React","PyTorch","Firebase","Kotlin","Python","FastAPI","Docker"],
      github: "https://github.com/Ahmad-211/NeuroNexus.git",
      live: "#",
      status: "Completed"
    },
    {
      title: "Smart Job Portal — AI Powered Recruitment",
      description: "A full-stack MERN application with AI-driven job matching, implementing resume parsing, skill extraction, and intelligent candidate ranking using custom NLP algorithms for 85%+ match accuracy. Features JWT-based authentication with role-based access control and responsive dashboards.",
      technologies: ["MongoDB","Express.js","React","Node.js","JWT","NLP","Tailwind CSS"],
      github: "https://github.com/Ahmad-211/smart-job-portal.git",
      live: "#",
      status: "Completed"
    },
    {
      title: "Auto Smart Khata & Inventory Manager",
      description: "A full-stack automated ERP for automotive spare parts, implementing a headless Django REST backend to manage high-volume inventory and credit-based Khata ledgers. Features an event-driven system using Django Signals for automated stock reconciliation with real-time search and tracking.",
      technologies: ["Next.js","Django REST Framework","PostgreSQL","Tailwind CSS","Django Signals"],
      github: "https://github.com/Ahmad-211/AutoSmart-Khata-Inventory-Manager.git",
      live: "#",
      status: "Completed"
    },
    {
      title: "RAG for Clinical Diagnostic Reasoning",
      description: "A Retrieval-Augmented Generation based clinical Q&A tool using MIMIC-IV data with LLMs and Streamlit. Enables context-aware medical responses with real-time document retrieval using vector embeddings for evidence-based diagnostic reasoning.",
      technologies: ["Python","NLP","Prompt Engineering","PyTorch","Vector Databases","Streamlit"],
      github: "https://github.com/Ahmad-211/RAG-for-Diagnostic-Reasoning-in-Clinical-Notes-DiReCT-.git",
      live: "#",
      status: "Completed"
    },
  ];

  // Other projects
  const otherProjects = [
    {
      title: "Pseudo2Code – Pseudo-code to C++ Generation",
      description: "A GPT-2 based model fine-tuned on the SPOC dataset to automatically convert pseudo-code into compilable C++ code, with an interactive Streamlit demo for inference.",
      technologies: ["Python","GPT-2","Hugging Face Transformers","Streamlit","SPOC Dataset"],
      github: "https://github.com/Ahmad-211/Pseudo2Code-Pseudo-code-to-Cpp-Generation-with-GPT-2.git",
      live: "#",
      status: "Completed"
    },
    {
      title: "Image Captioning System",
      description: "A neural image captioning system using ResNet-50 encoder and LSTM decoder, trained on Flickr30k dataset to generate descriptive captions for images with a Streamlit interface.",
      technologies: ["Python","PyTorch","ResNet-50","LSTM","Flickr30k","Streamlit"],
      github: "https://github.com/Ahmad-211/Neural-Storyteller-Image-Captioning-with-Seq2Seq.git",
      live: "#",
      status: "Completed"
    },
    {
      title: "Automation Exercise E-Commerce — Cypress E2E Suite",
      description: "A comprehensive end-to-end test automation suite for an e-commerce platform built with Cypress and the Page Object Model pattern for maintainable and scalable UI testing.",
      technologies: ["Cypress","JavaScript","Page Object Model"],
      github: "https://github.com/Ahmad-211/Cypress-UI-Testing.git",
      live: "#",
      status: "Completed"
    },
    {
      title: "Node.js Auth App — CI/CD Automation Pipeline",
      description: "A Node.js authentication application with an automated CI/CD pipeline using Jenkins, Mocha, and Chai for continuous testing and deployment.",
      technologies: ["Mocha","Chai","Jenkins","POM","Node.js"],
      github: "https://github.com/Ahmad-211/Node.js-Authentication-App-Mocha-Chai-Jenkins-Pipeline.git",
      live: "#",
      status: "Completed"
    },
    {
      title: "Conversational Chatbot in Urdu",
      description: "An Urdu NLP project for sentence completion and conversational text generation using a Transformer-based encoder-decoder architecture for natural Urdu language conversations.",
      technologies: ["Python","PyTorch","Transformer","NLP","Urdu NLP"],
      github: "https://github.com/Ahmad-211/Conversational-Chatbot-in-Urdu-main.git",
      live: "#",
      status: "Completed"
    },
  ];

  const getStatusColor = (status: string) =>
    status === "Completed"
      ? "bg-green-500/10 text-green-500 border-green-500/20"
      : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";

  return (
    <section id="projects" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              My <span className="hero-text">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A showcase of projects I've built to apply my skills and explore new technologies. Each project represents a learning journey and demonstrates different aspects of my development expertise.
            </p>
          </div>
        </SectionReveal>

        {/* Featured Projects */}
        <SectionReveal>
          <div className="mb-12">
            <h3 className="text-3xl font-semibold mb-6 text-center md:text-left">Featured Projects</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredProjects.map((project, index) => (
                <SectionReveal key={project.title} delay={index * 120}>
                  <Card className="glass-card hover:scale-105 transition-all duration-300 group shadow-lg">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <CardTitle className="text-xl group-hover:text-primary transition-colors">{project.title}</CardTitle>
                        <Badge variant="outline" className={getStatusColor(project.status)}>{project.status}</Badge>
                      </div>
                      <ExpandableDescription text={project.description} />
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1" onClick={() => window.open(project.github, '_blank')}>
                          <Github size={16} className="mr-2" />
                          Code
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </SectionReveal>
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* Other Projects */}
        <SectionReveal delay={featuredProjects.length * 120}>
          <div className="mb-12">
            <h3 className="text-3xl font-semibold mb-6 text-center md:text-left">Other Projects</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherProjects.map((project, index) => (
                <SectionReveal key={project.title} delay={index * 100}>
                  <Card className="glass-card hover:scale-105 transition-all duration-300 group shadow-lg">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <CardTitle className="text-xl group-hover:text-primary transition-colors">{project.title}</CardTitle>
                        <Badge variant="outline" className={getStatusColor(project.status)}>{project.status}</Badge>
                      </div>
                      <ExpandableDescription text={project.description} />
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1" onClick={() => window.open(project.github, '_blank')}>
                          <Github size={16} className="mr-2" />
                          Code
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </SectionReveal>
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* CTA: Visit GitHub */}
        <div className="text-center mt-16 animate-fade-in">
          <Card className="glass-card max-w-2xl mx-auto">
            <CardContent className="p-8">
              <Code size={48} className="mx-auto mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-4">More Projects on GitHub</h3>
              <p className="text-muted-foreground mb-6">
                Check out my GitHub profile to see more projects, contributions, and my coding journey.
              </p>
              <Button size="lg" onClick={() => window.open('https://github.com/Ahmad-211', '_blank')} className="tech-glow">
                <Github size={20} className="mr-2" />
                Visit My GitHub
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Projects;