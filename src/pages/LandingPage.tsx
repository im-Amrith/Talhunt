import React, { Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Users, Target, TrendingUp, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Scene3D } from '@/components/Scene3D';
import { FlowingBackground } from '@/components/FlowingBackground';
import { ThemeToggle } from '@/components/ThemeToggle';

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Target,
      title: 'Smart Matching',
      description: 'AI-powered skill matching that understands context and relevance.',
    },
    {
      icon: TrendingUp,
      title: 'Intelligent Ranking',
      description: 'Candidates ranked by weighted scoring across multiple criteria.',
    },
    {
      icon: Zap,
      title: 'Instant Results',
      description: 'Parse job descriptions and rank candidates in seconds.',
    },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <FlowingBackground />
      
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<div className="w-full h-full bg-background" />}>
          <Scene3D />
        </Suspense>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="container mx-auto px-4 py-6">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary shadow-glow">
                <Users className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">TalentRank</span>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Button 
                onClick={() => navigate('/app')}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Launch App
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="container mx-auto px-4 pt-20 pb-32">
          <div className="max-w-3xl mx-auto text-center">
            <div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/30 backdrop-blur-sm border border-secondary/50 mb-8 animate-fade-in"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Intelligent Candidate Ranking</span>
            </div>
            
            <h1 
              className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight animate-slide-up"
              style={{ animationDelay: '0.1s' }}
            >
              Find Your
              <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Perfect Candidates
              </span>
            </h1>
            
            <p 
              className="text-xl text-muted-foreground mb-10 max-w-xl mx-auto leading-relaxed animate-slide-up"
              style={{ animationDelay: '0.2s' }}
            >
              Parse job descriptions, filter by skills, and rank candidates intelligently. 
              Streamline your hiring process with smart automation.
            </p>
            
            <div 
              className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up"
              style={{ animationDelay: '0.3s' }}
            >
              <Button 
                size="lg"
                onClick={() => navigate('/app')}
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow px-8 py-6 text-lg"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 px-8 py-6 text-lg"
              >
                Watch Demo
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:shadow-elevated transition-all duration-500 animate-slide-up"
                style={{ animationDelay: `${0.4 + index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="container mx-auto px-4 py-20">
          <div 
            className="p-12 rounded-3xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-secondary blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-accent blur-2xl" />
            </div>
            
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {[
                { value: '10x', label: 'Faster Screening' },
                { value: '95%', label: 'Match Accuracy' },
                { value: '500+', label: 'Happy Recruiters' },
              ].map((stat, index) => (
                <div 
                  key={stat.label}
                  className="animate-slide-up"
                  style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                >
                  <p className="text-5xl font-bold mb-2">{stat.value}</p>
                  <p className="text-primary-foreground/80 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="container mx-auto px-4 py-8 border-t border-border/50">
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span>TalentRank — Smart Hiring, Simplified</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;
