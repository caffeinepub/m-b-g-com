import { Shield, Calendar, Smartphone } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function AboutPage() {
  usePageMeta({
    title: 'About Us - PakGovtJobsDaily.com',
    description: 'Learn about PakGovtJobsDaily.com - your trusted platform for verified government job updates in Pakistan.',
  });

  const highlights = [
    {
      icon: Shield,
      title: 'Verified Information',
      description: 'All job postings are verified from official government sources',
    },
    {
      icon: Calendar,
      title: 'Daily Updates',
      description: 'Fresh job listings added every day so you never miss an opportunity',
    },
    {
      icon: Smartphone,
      title: 'Mobile Friendly',
      description: 'Access job listings anytime, anywhere on any device',
    },
  ];

  return (
    <div className="py-16 md:py-24">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center space-y-4 mb-16">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              About PakGovtJobsDaily.com
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your trusted platform for verified government job updates in Pakistan
            </p>
          </div>

          {/* Two Column Layout */}
          <div className="grid gap-12 lg:grid-cols-2 items-center mb-16">
            {/* Illustration */}
            <div className="order-2 lg:order-1">
              <img 
                src="/assets/generated/pakgovtjobsdaily-about-illustration.dim_1200x900.png" 
                alt="Professional office environment" 
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>

            {/* Text Content */}
            <div className="order-1 lg:order-2 space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold">Who We Are</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  PakGovtJobsDaily.com is your trusted platform for verified Government Job updates in Pakistan. 
                  We provide daily updates about FPSC, PPSC, SPSC, Police, Army, Teaching, and other government departments.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Our Mission</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-primary text-xl">✅</span>
                    <span className="text-muted-foreground">Accurate & authentic job posts</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary text-xl">✅</span>
                    <span className="text-muted-foreground">Daily updates so you never miss opportunities</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary text-xl">✅</span>
                    <span className="text-muted-foreground">Mobile-friendly and easy navigation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary text-xl">✅</span>
                    <span className="text-muted-foreground">Trusted information from official sources</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Icons Section */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Why Choose Us</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {highlights.map((highlight, index) => {
                const Icon = highlight.icon;
                return (
                  <div 
                    key={index}
                    className="flex flex-col items-center text-center gap-4 p-8 rounded-xl bg-card border border-border/50 hover:border-primary/50 transition-colors"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold">
                        {highlight.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
