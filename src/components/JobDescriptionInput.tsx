import React from 'react';
import { FileText, Sparkles, CheckCircle2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { JobDescription } from '@/lib/types';

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
  parsedJob: JobDescription | null;
  onParse: () => void;
}

export function JobDescriptionInput({ value, onChange, parsedJob, onParse }: JobDescriptionInputProps) {
  return (
    <Card className="overflow-hidden border-border/50 shadow-soft hover:shadow-elevated transition-shadow duration-300">
      <CardHeader className="pb-4 bg-gradient-to-br from-primary/5 to-secondary/10">
        <CardTitle className="flex items-center gap-3 text-lg">
          <div className="p-2 rounded-lg bg-primary/10">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <span>Job Description</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 pt-5">
        <Textarea
          placeholder="Paste your job description here to automatically extract skills, experience requirements, and more..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-h-[180px] resize-none border-border/50 bg-background/50 focus:bg-background transition-colors"
        />
        
        <Button 
          onClick={onParse} 
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-soft" 
          disabled={!value.trim()}
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Parse Job Description
        </Button>

        {parsedJob && (
          <div className="space-y-5 pt-5 border-t border-border/50 animate-fade-in">
            <div className="flex items-center gap-2 text-sm font-medium text-success">
              <CheckCircle2 className="w-4 h-4" />
              <span>Successfully parsed</span>
            </div>
            
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Required Skills</h4>
              <div className="flex flex-wrap gap-2">
                {parsedJob.requiredSkills.map(skill => (
                  <Badge 
                    key={skill} 
                    className="bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20"
                  >
                    {skill}
                  </Badge>
                ))}
                {parsedJob.requiredSkills.length === 0 && (
                  <span className="text-sm text-muted-foreground italic">No required skills detected</span>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Preferred Skills</h4>
              <div className="flex flex-wrap gap-2">
                {parsedJob.preferredSkills.map(skill => (
                  <Badge 
                    key={skill} 
                    variant="secondary"
                    className="bg-secondary/50 text-secondary-foreground"
                  >
                    {skill}
                  </Badge>
                ))}
                {parsedJob.preferredSkills.length === 0 && (
                  <span className="text-sm text-muted-foreground italic">No preferred skills detected</span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-muted/30">
              <div>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Min Experience</span>
                <p className="font-semibold text-foreground">{parsedJob.minimumExperience} years</p>
              </div>
              {parsedJob.location && (
                <div>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Location</span>
                  <p className="font-semibold text-foreground">{parsedJob.location}</p>
                </div>
              )}
              {parsedJob.salaryRange && (
                <div className="col-span-2">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Salary Range</span>
                  <p className="font-semibold text-foreground">
                    ${parsedJob.salaryRange.min.toLocaleString()} - ${parsedJob.salaryRange.max.toLocaleString()}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
