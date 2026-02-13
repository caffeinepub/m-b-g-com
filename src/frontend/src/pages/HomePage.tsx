import { Shield, Calendar, Phone, Smartphone, Briefcase } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function HomePage() {
  usePageMeta({
    title: 'PakGovtJobsDaily.com - Latest Government Jobs in Pakistan',
    description: 'Your ultimate source for latest government jobs in Pakistan. Find verified job listings, application deadlines, and official updates daily.',
  });

  const features = [
    { icon: Shield, text: 'Verified Jobs' },
    { icon: Calendar, text: 'Daily Updates' },
    { icon: Phone, text: 'Easy Contact' },
    { icon: Smartphone, text: 'Mobile Friendly' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-accent/20 to-background">
        <div className="container py-16 md:py-24 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  Your Ultimate Source for Latest Government Jobs in Pakistan – Updated Daily!
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  Find verified job listings, application deadlines, and official updates instantly.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="rounded-full">
                  <Link to="/jobs">
                    <Briefcase className="mr-2 h-5 w-5" />
                    Browse Jobs
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full">
                  <Link to="/about">
                    Learn More About Us →
                  </Link>
                </Button>
              </div>
            </div>

            <div className="relative">
              <img 
                src="/assets/generated/pakgovtjobsdaily-hero.dim_1600x900.png" 
                alt="Government Jobs in Pakistan" 
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Feature Icons Section */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Why Choose PakGovtJobsDaily.com?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We provide reliable and up-to-date information about government job opportunities across Pakistan
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index}
                  className="flex flex-col items-center gap-4 p-6 rounded-xl bg-card border border-border/50 hover:border-primary/50 transition-colors text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-base">
                    {feature.text}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Jobs CTA Section */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 via-accent/20 to-primary/5 rounded-2xl p-8 md:p-12 text-center space-y-6">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Explore Latest Government Job Opportunities
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Browse verified government job listings from FPSC, PPSC, SPSC, KPPSC, BPSC and other official departments across Pakistan.
              </p>
            </div>
            <Button asChild size="lg" className="rounded-full">
              <Link to="/jobs">
                <Briefcase className="mr-2 h-5 w-5" />
                View All Jobs
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Get in Touch With Us
              </h2>
              <p className="text-lg text-muted-foreground">
                Have questions or need assistance? Our team is here to help you with any inquiries about government job opportunities in Pakistan.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="rounded-full">
                <Link to="/contact">
                  Contact Us Today
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link to="/about">
                  About Our Mission
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
