import React, { useEffect, useState } from 'react';
import { MapPin, Briefcase, DollarSign, Mail, ChevronDown, ChevronUp } from 'lucide-react';
import { CandidateScore } from '@/lib/types';
import { ScoreRing } from './ScoreRing';
import { SkillTag } from './SkillTag';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface CandidateCardProps {
  candidateScore: CandidateScore;
  rank: number;
}

export function CandidateCard({ candidateScore, rank }: CandidateCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const { candidate, totalScore, matchedRequiredSkills, matchedPreferredSkills, missingRequiredSkills, experienceFit } = candidateScore;

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), rank * 100);
    return () => clearTimeout(timer);
  }, [rank]);

  const experienceBadge = {
    under: { label: 'Under-experienced', className: 'bg-destructive/10 text-destructive border-destructive/20' },
    exact: { label: 'Good fit', className: 'bg-success/10 text-success border-success/20' },
    over: { label: 'Senior', className: 'bg-secondary text-secondary-foreground border-secondary' },
  };

  const initials = candidate.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase();

  const rankStyles = rank <= 3 
    ? 'bg-primary text-primary-foreground shadow-glow' 
    : 'bg-muted text-muted-foreground';

  return (
    <Card 
      className={`candidate-card group overflow-hidden transition-all duration-500 ${
        isVisible 
          ? 'opacity-100 translate-y-0 scale-100' 
          : 'opacity-0 translate-y-8 scale-95'
      }`}
    >
      <CardContent className="p-0">
        {/* Top accent bar with gradient animation */}
        <div className="h-1 bg-gradient-to-r from-primary via-secondary to-accent relative overflow-hidden">
          <div 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            style={{
              animation: 'shimmer 2s infinite',
              transform: 'translateX(-100%)',
            }}
          />
        </div>
        
        <div className="p-6">
          <div className="flex items-start gap-4">
            {/* Rank badge with pulse animation for top 3 */}
            <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm transition-transform duration-300 group-hover:scale-110 ${rankStyles} ${rank <= 3 ? 'animate-pulse' : ''}`}>
              #{rank}
            </div>

            {/* Avatar with hover effect */}
            <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/40 flex items-center justify-center border border-border/50 transition-all duration-300 group-hover:shadow-glow group-hover:scale-105">
              <span className="text-lg font-bold text-primary">{initials}</span>
            </div>

            {/* Main info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {candidate.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-1">
                    <Mail className="w-3.5 h-3.5" />
                    <span>{candidate.email}</span>
                  </div>
                </div>
                
                <ScoreRing score={totalScore} size={64} strokeWidth={5} />
              </div>

              {/* Meta info with staggered animation */}
              <div className="flex flex-wrap items-center gap-3 mt-4">
                {[
                  { icon: MapPin, value: candidate.location },
                  { icon: Briefcase, value: `${candidate.yearsOfExperience} years` },
                  candidate.salaryExpectation && { icon: DollarSign, value: `$${candidate.salaryExpectation.toLocaleString()}` },
                ].filter(Boolean).map((item, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-1.5 text-sm text-muted-foreground bg-muted/30 px-2.5 py-1 rounded-lg transition-all duration-300 hover:bg-muted/50"
                    style={{ 
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
                      transition: `all 0.3s ease ${0.3 + index * 0.1}s`,
                    }}
                  >
                    <item.icon className="w-3.5 h-3.5" />
                    <span>{item.value}</span>
                  </div>
                ))}
                <Badge 
                  variant="outline" 
                  className={`ml-auto border transition-all duration-300 ${experienceBadge[experienceFit].className}`}
                  style={{ 
                    opacity: isVisible ? 1 : 0,
                    transition: 'opacity 0.3s ease 0.6s',
                  }}
                >
                  {experienceBadge[experienceFit].label}
                </Badge>
              </div>

              {/* Skills section with expand/collapse */}
              <div className="mt-5 space-y-4">
                {matchedRequiredSkills.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Matched Required Skills
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {matchedRequiredSkills.map((skill, index) => (
                        <div
                          key={skill}
                          style={{
                            opacity: isVisible ? 1 : 0,
                            transform: isVisible ? 'scale(1)' : 'scale(0.8)',
                            transition: `all 0.3s ease ${0.4 + index * 0.05}s`,
                          }}
                        >
                          <SkillTag skill={skill} type="match" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {matchedPreferredSkills.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Bonus Skills
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {matchedPreferredSkills.map((skill, index) => (
                        <div
                          key={skill}
                          style={{
                            opacity: isVisible ? 1 : 0,
                            transform: isVisible ? 'scale(1)' : 'scale(0.8)',
                            transition: `all 0.3s ease ${0.5 + index * 0.05}s`,
                          }}
                        >
                          <SkillTag skill={skill} type="preferred" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {missingRequiredSkills.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Missing Skills
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {missingRequiredSkills.map((skill, index) => (
                        <div
                          key={skill}
                          style={{
                            opacity: isVisible ? 1 : 0,
                            transform: isVisible ? 'scale(1)' : 'scale(0.8)',
                            transition: `all 0.3s ease ${0.6 + index * 0.05}s`,
                          }}
                        >
                          <SkillTag skill={skill} type="missing" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Expandable resume section */}
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="mt-5 w-full p-4 rounded-xl bg-muted/20 border border-border/30 hover:bg-muted/30 transition-all duration-300 text-left group/resume"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Resume Summary</span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground transition-transform group-hover/resume:text-primary" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground transition-transform group-hover/resume:text-primary" />
                  )}
                </div>
                <p className={`text-sm text-muted-foreground leading-relaxed transition-all duration-300 ${isExpanded ? '' : 'line-clamp-2'}`}>
                  {candidate.resumeText}
                </p>
              </button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
