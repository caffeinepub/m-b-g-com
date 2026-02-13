import { usePageMeta } from '@/hooks/usePageMeta';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, MapPin, Calendar, Briefcase } from 'lucide-react';

interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  deadline: string;
  jobType: string;
  applyUrl: string;
  description: string;
}

const governmentJobs: Job[] = [
  {
    id: 1,
    title: 'Assistant Director',
    department: 'Federal Public Service Commission (FPSC)',
    location: 'Islamabad',
    deadline: '2026-03-15',
    jobType: 'Permanent',
    applyUrl: 'https://www.fpsc.gov.pk/',
    description: 'FPSC invites applications for the position of Assistant Director in various federal departments.',
  },
  {
    id: 2,
    title: 'Junior Clerk',
    department: 'Punjab Public Service Commission (PPSC)',
    location: 'Lahore, Punjab',
    deadline: '2026-03-20',
    jobType: 'Permanent',
    applyUrl: 'https://www.ppsc.gop.pk/',
    description: 'PPSC is hiring Junior Clerks for various government departments across Punjab province.',
  },
  {
    id: 3,
    title: 'Medical Officer',
    department: 'Sindh Public Service Commission (SPSC)',
    location: 'Karachi, Sindh',
    deadline: '2026-03-25',
    jobType: 'Permanent',
    applyUrl: 'https://www.spsc.gov.pk/',
    description: 'SPSC announces vacancies for Medical Officers in public health facilities across Sindh.',
  },
  {
    id: 4,
    title: 'Sub Engineer',
    department: 'Khyber Pakhtunkhwa Public Service Commission (KPPSC)',
    location: 'Peshawar, KP',
    deadline: '2026-03-18',
    jobType: 'Permanent',
    applyUrl: 'https://www.kppsc.gov.pk/',
    description: 'KPPSC invites applications for Sub Engineer positions in the Public Works Department.',
  },
  {
    id: 5,
    title: 'Assistant Education Officer',
    department: 'Balochistan Public Service Commission (BPSC)',
    location: 'Quetta, Balochistan',
    deadline: '2026-03-22',
    jobType: 'Permanent',
    applyUrl: 'https://www.bpsc.gob.pk/',
    description: 'BPSC announces recruitment for Assistant Education Officers in the Education Department.',
  },
  {
    id: 6,
    title: 'Data Entry Operator',
    department: 'National Database and Registration Authority (NADRA)',
    location: 'Multiple Cities',
    deadline: '2026-03-30',
    jobType: 'Contract',
    applyUrl: 'https://www.nadra.gov.pk/',
    description: 'NADRA is hiring Data Entry Operators for various registration centers nationwide.',
  },
  {
    id: 7,
    title: 'Accounts Officer',
    department: 'State Bank of Pakistan',
    location: 'Karachi',
    deadline: '2026-04-05',
    jobType: 'Permanent',
    applyUrl: 'https://www.sbp.org.pk/',
    description: 'State Bank of Pakistan invites applications for Accounts Officer positions.',
  },
  {
    id: 8,
    title: 'Primary School Teacher',
    department: 'Elementary & Secondary Education Department',
    location: 'Punjab',
    deadline: '2026-03-28',
    jobType: 'Permanent',
    applyUrl: 'https://www.schools.punjab.gov.pk/',
    description: 'Education Department Punjab announces vacancies for Primary School Teachers.',
  },
  {
    id: 9,
    title: 'Constable',
    department: 'Pakistan Police',
    location: 'Sindh',
    deadline: '2026-04-10',
    jobType: 'Permanent',
    applyUrl: 'https://www.sindhpolice.gov.pk/',
    description: 'Sindh Police Department is recruiting Constables for law enforcement duties.',
  },
  {
    id: 10,
    title: 'Stenographer',
    department: 'Ministry of Foreign Affairs',
    location: 'Islamabad',
    deadline: '2026-04-01',
    jobType: 'Permanent',
    applyUrl: 'https://www.mofa.gov.pk/',
    description: 'Ministry of Foreign Affairs invites applications for Stenographer positions.',
  },
];

export default function JobsPage() {
  usePageMeta({
    title: 'Government Jobs in Pakistan - PakGovtJobsDaily.com',
    description: 'Browse the latest government job opportunities in Pakistan. Find verified listings from FPSC, PPSC, SPSC, KPPSC, BPSC and other government departments.',
  });

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-accent/20 to-background py-12 md:py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Latest Government Jobs in Pakistan
            </h1>
            <p className="text-lg text-muted-foreground">
              Browse verified government job opportunities from official sources. Updated daily with new positions across Pakistan.
            </p>
          </div>
        </div>
      </section>

      {/* Jobs Listing Section */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {governmentJobs.map((job) => (
              <Card key={job.id} className="flex flex-col hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <Badge variant="secondary">{job.jobType}</Badge>
                  </div>
                  <CardTitle className="text-xl">{job.title}</CardTitle>
                  <CardDescription className="font-medium text-foreground/80">
                    {job.department}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-3">
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {job.description}
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin size={16} className="flex-shrink-0" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar size={16} className="flex-shrink-0" />
                      <span>Deadline: {new Date(job.deadline).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Briefcase size={16} className="flex-shrink-0" />
                      <span>{job.jobType} Position</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    asChild 
                    className="w-full"
                  >
                    <a 
                      href={job.applyUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      Apply Now
                      <ExternalLink size={16} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              How to Apply for Government Jobs
            </h2>
            <p className="text-muted-foreground">
              Click the "Apply Now" button on any job listing to visit the official website of the respective department or commission. Follow their application process and submit your documents before the deadline.
            </p>
            <p className="text-sm text-muted-foreground">
              All job listings are sourced from official government websites. Please verify details on the official site before applying.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
