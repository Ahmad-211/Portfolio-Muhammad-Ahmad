import { Card, CardContent } from '@/components/ui/card';
import SectionReveal from './SectionReveal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Phone,
  Mail,
  MapPin,
  Github,
  Linkedin,
  MessageCircle,
  Download,
  CheckCircle,
} from 'lucide-react';

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'ahmaddnadeem150@gmail.com',
      action: () => window.open('mailto:ahmaddnadeem150@gmail.com'),
      color: 'text-blue-500',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+92 316 0680273',
      action: () => window.open('tel:+923160680273'),
      color: 'text-green-500',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Faisalabad, Pakistan',
      action: () => {},
      color: 'text-red-500',
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      value: 'Ahmad-211',
      link: 'https://github.com/Ahmad-211',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Muhammad Ahmad',
      link: 'https://www.linkedin.com/in/muhammad-ahmad-716416353',
    },
  ];

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs sm:text-sm font-medium text-primary mb-5">
              Contact
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Let's build something <span className="hero-text">meaningful</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              I'm currently open to full‑time opportunities in full-stack development,
              software quality assurance, and AI/ML engineering. If you think
              I'd be a good fit for your team, feel free to reach out.
            </p>
          </div>
        </SectionReveal>

        <div className="max-w-5xl mx-auto">
          <SectionReveal delay={120}>
            <Card className="glass-card border border-border/50 shadow-lg">
              <CardContent className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-12">
                  {/* Left column: contact & social */}
                  <div className="flex flex-col space-y-6">
                    <h3 className="text-2xl font-semibold flex items-center">
                      <MessageCircle className="mr-3 text-primary" size={26} />
                      Let's Connect
                    </h3>
                    {/* Primary contact methods */}
                    <div className="space-y-4">
                      {contactMethods.map((method, index) => (
                        <div
                          key={index}
                          onClick={method.action}
                          className="flex items-center gap-4 rounded-2xl border border-border/40 bg-background/40 p-4 transition-all duration-300 hover:bg-secondary/20 hover:shadow-md cursor-pointer"
                        >
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/50 ${method.color}`}
                          >
                            <method.icon size={22} />
                          </div>
                          <div>
                            <p className="font-medium">{method.label}</p>
                            <p className="text-sm text-muted-foreground">{method.value}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* Social profiles */}
                    <div className="pt-6 border-t border-border/50">
                      <h4 className="text-lg font-semibold mb-4">Find Me Online</h4>
                      <div className="space-y-3">
                        {socialLinks.map((social, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between rounded-2xl border border-border/40 bg-background/40 p-4"
                          >
                            <div className="flex items-center gap-3">
                              <social.icon size={20} className="text-primary" />
                              <div>
                                <p className="font-medium">{social.label}</p>
                                <p className="text-sm text-muted-foreground">{social.value}</p>
                              </div>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => window.open(social.link, '_blank')}
                            >
                              Visit
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                    {/* Call-to-action buttons */}
                    <div className="pt-6 border-t border-border/50">
                      <div className="flex flex-col sm:flex-row items-start md:items-center gap-4">
                        <Button
                          size="lg"
                          onClick={() => window.open('mailto:ahmaddnadeem150@gmail.com')}
                          className="tech-glow"
                        >
                          <Mail size={20} className="mr-2" />
                          Email Me
                        </Button>
                        <Button
                          variant="outline"
                          size="lg"
                          onClick={() =>
                            window.open(
                              'https://www.linkedin.com/in/muhammad-ahmad-716416353',
                              '_blank'
                            )
                          }
                        >
                          <Linkedin size={20} className="mr-2" />
                          Connect on LinkedIn
                        </Button>
                        <Button
                          variant="secondary"
                          size="lg"
                          onClick={() => window.open('/CV M. Ahmad( Full stack).pdf', '_blank')}
                        >
                          <Download size={20} className="mr-2" />
                          Resume
                        </Button>
                      </div>
                    </div>
                  </div>
                  {/* Right column: professional snapshot */}
                  <div className="flex flex-col space-y-6">
                    <h3 className="text-2xl font-semibold">Professional Snapshot</h3>
                    <Badge className="bg-green-500/10 text-green-500 border border-green-500/20 rounded-full px-3 py-1">
                      Open to Full‑Time Roles
                    </Badge>
                    <p className="text-muted-foreground leading-7">
                      Final-Year BSCS Student • CGPA: 3.30/4.0
                      <br />
                      FAST NUCES
                    </p>
                    <div>
                      <h5 className="font-semibold mb-2 text-primary">Areas of Interest</h5>
                      <div className="flex flex-wrap gap-2">
                        {['Full‑Stack Development','SQA & Automation','AI/ML & NLP','Backend Systems','Generative AI'].map((interest, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className="rounded-full border border-border/50 bg-background/60 text-xs"
                          >
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-2 text-primary">What I'm Looking For</h5>
                      <ul className="space-y-2 text-muted-foreground leading-7">
                        {[
                          'Full‑stack development roles (MERN / Django)',
                          'SQA & automation testing positions',
                          'AI/ML engineering opportunities',
                          'Growth‑oriented engineering environments',
                        ].map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle size={16} className="text-primary mt-[2px]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="text-sm text-muted-foreground leading-6">
                      I'm always excited to connect with recruiters, engineers, and teams
                      working on meaningful products.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;