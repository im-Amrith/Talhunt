import React from 'react';
import { Users, TrendingUp, UserX, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RankingResult } from '@/lib/types';
import { CandidateCard } from './CandidateCard';

interface ResultsPanelProps {
  results: RankingResult | null;
}

export function ResultsPanel({ results }: ResultsPanelProps) {
  if (!results) {
    return (
      <Card className="h-full flex items-center justify-center border-border/50 shadow-soft">
        <CardContent className="text-center py-16">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/20 flex items-center justify-center">
            <Users className="w-10 h-10 text-primary/50" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">No Results Yet</h3>
          <p className="text-muted-foreground max-w-sm mx-auto leading-relaxed">
            Parse a job description and apply filters to see ranked candidates here.
          </p>
        </CardContent>
      </Card>
    );
  }

  const { rankedCandidates, totalCandidates, filteredOut } = results;

  return (
    <div className="space-y-6">
      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="border-border/50 shadow-soft hover:shadow-elevated transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary/10">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">{totalCandidates}</p>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Total Candidates</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-border/50 shadow-soft hover:shadow-elevated transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-success/10">
              <TrendingUp className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">{rankedCandidates.length}</p>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Matched</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-border/50 shadow-soft hover:shadow-elevated transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-destructive/10">
              <UserX className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">{filteredOut}</p>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Filtered Out</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Ranked candidates */}
      <Card className="border-border/50 shadow-soft overflow-hidden">
        <CardHeader className="pb-4 bg-gradient-to-br from-secondary/5 to-accent/5">
          <CardTitle className="flex items-center gap-3 text-lg">
            <div className="p-2 rounded-lg bg-secondary/30">
              <Award className="w-5 h-5 text-primary" />
            </div>
            <span>Ranked Candidates</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          {rankedCandidates.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-muted/30 flex items-center justify-center">
                <UserX className="w-8 h-8 text-muted-foreground/50" />
              </div>
              <p className="text-foreground font-medium">No candidates match your criteria</p>
              <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters to see more results</p>
            </div>
          ) : (
            <div className="space-y-5">
              {rankedCandidates.map((candidateScore, index) => (
                <CandidateCard
                  key={candidateScore.candidate.id}
                  candidateScore={candidateScore}
                  rank={index + 1}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
