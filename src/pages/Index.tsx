import React, { useState, useMemo } from 'react';
import { Users, Zap, Sparkles } from 'lucide-react';
import { JobDescriptionInput } from '@/components/JobDescriptionInput';
import { FilterPanel } from '@/components/FilterPanel';
import { ResultsPanel } from '@/components/ResultsPanel';
import { ThemeToggle } from '@/components/ThemeToggle';
import { parseJobDescription } from '@/lib/jobParser';
import { filterAndRankCandidates } from '@/lib/candidateScorer';
import { sampleCandidates, sampleJobDescription } from '@/lib/sampleData';
import { JobDescription, RecruiterFilters, RankingResult } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const { toast } = useToast();
  const [jobDescText, setJobDescText] = useState('');
  const [parsedJob, setParsedJob] = useState<JobDescription | null>(null);
  const [filters, setFilters] = useState<RecruiterFilters>({
    skills: [],
    minimumExperience: 0,
    locations: [],
    salaryRange: undefined,
  });
  const [results, setResults] = useState<RankingResult | null>(null);

  const availableSkills = useMemo(() => {
    const skills = new Set<string>();
    sampleCandidates.forEach(c => c.skills.forEach(s => skills.add(s)));
    return Array.from(skills).sort();
  }, []);

  const availableLocations = useMemo(() => {
    const locations = new Set<string>();
    sampleCandidates.forEach(c => locations.add(c.location));
    return Array.from(locations).sort();
  }, []);

  const handleParse = () => {
    const parsed = parseJobDescription(jobDescText);
    setParsedJob(parsed);
    
    setFilters(prev => ({
      ...prev,
      skills: parsed.requiredSkills,
      minimumExperience: parsed.minimumExperience,
      salaryRange: parsed.salaryRange,
    }));

    const rankingResults = filterAndRankCandidates(sampleCandidates, parsed, {
      ...filters,
      skills: parsed.requiredSkills,
      minimumExperience: parsed.minimumExperience,
      salaryRange: parsed.salaryRange,
    });
    
    setResults(rankingResults);

    toast({
      title: 'Job Description Parsed',
      description: `Found ${parsed.requiredSkills.length} required skills and ${parsed.preferredSkills.length} preferred skills.`,
    });
  };

  const handleFiltersChange = (newFilters: RecruiterFilters) => {
    setFilters(newFilters);
    
    if (parsedJob) {
      const rankingResults = filterAndRankCandidates(sampleCandidates, parsedJob, newFilters);
      setResults(rankingResults);
    }
  };

  const loadSampleData = () => {
    setJobDescText(sampleJobDescription);
    toast({
      title: 'Sample Data Loaded',
      description: 'A sample job description has been loaded. Click "Parse Job Description" to analyze it.',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/15 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-secondary rounded-xl blur-md opacity-50" />
                <div className="relative p-3 rounded-xl bg-primary">
                  <Users className="w-6 h-6 text-primary-foreground" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground tracking-tight">
                  TalentRank
                </h1>
                <p className="text-sm text-muted-foreground font-medium">
                  Smart Candidate Filtering & Ranking
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                onClick={loadSampleData}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-soft"
              >
                <Zap className="w-4 h-4 mr-2" />
                Load Sample Data
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <JobDescriptionInput
              value={jobDescText}
              onChange={setJobDescText}
              parsedJob={parsedJob}
              onParse={handleParse}
            />
            
            <FilterPanel
              filters={filters}
              onFiltersChange={handleFiltersChange}
              availableSkills={availableSkills}
              availableLocations={availableLocations}
            />
          </div>

          {/* Right content */}
          <div className="lg:col-span-8">
            <ResultsPanel results={results} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-border bg-card/50 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span className="font-medium">TalentRank</span>
            <span>— Intelligent candidate matching powered by smart algorithms</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
