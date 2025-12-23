import React from 'react';
import { SlidersHorizontal, X, RotateCcw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { RecruiterFilters } from '@/lib/types';

interface FilterPanelProps {
  filters: RecruiterFilters;
  onFiltersChange: (filters: RecruiterFilters) => void;
  availableSkills: string[];
  availableLocations: string[];
}

export function FilterPanel({ filters, onFiltersChange, availableSkills, availableLocations }: FilterPanelProps) {
  const [skillInput, setSkillInput] = React.useState('');
  const [locationInput, setLocationInput] = React.useState('');

  const addSkill = (skill: string) => {
    if (skill && !filters.skills.includes(skill)) {
      onFiltersChange({
        ...filters,
        skills: [...filters.skills, skill],
      });
    }
    setSkillInput('');
  };

  const removeSkill = (skill: string) => {
    onFiltersChange({
      ...filters,
      skills: filters.skills.filter(s => s !== skill),
    });
  };

  const addLocation = (location: string) => {
    if (location && !filters.locations.includes(location)) {
      onFiltersChange({
        ...filters,
        locations: [...filters.locations, location],
      });
    }
    setLocationInput('');
  };

  const removeLocation = (location: string) => {
    onFiltersChange({
      ...filters,
      locations: filters.locations.filter(l => l !== location),
    });
  };

  const filteredSkillSuggestions = availableSkills.filter(
    skill => 
      skill.toLowerCase().includes(skillInput.toLowerCase()) &&
      !filters.skills.includes(skill)
  ).slice(0, 5);

  const filteredLocationSuggestions = availableLocations.filter(
    loc => 
      loc.toLowerCase().includes(locationInput.toLowerCase()) &&
      !filters.locations.includes(loc)
  ).slice(0, 5);

  return (
    <Card className="overflow-hidden border-border/50 shadow-soft hover:shadow-elevated transition-shadow duration-300">
      <CardHeader className="pb-4 bg-gradient-to-br from-secondary/10 to-accent/5">
        <CardTitle className="flex items-center gap-3 text-lg">
          <div className="p-2 rounded-lg bg-secondary/30">
            <SlidersHorizontal className="w-5 h-5 text-primary" />
          </div>
          <span>Filters</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 pt-5">
        {/* Skills Filter */}
        <div className="space-y-3">
          <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Required Skills
          </Label>
          <div className="flex flex-wrap gap-2 min-h-[36px]">
            {filters.skills.map(skill => (
              <Badge 
                key={skill} 
                className="gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90 pr-1.5"
              >
                {skill}
                <button 
                  onClick={() => removeSkill(skill)} 
                  className="p-0.5 hover:bg-primary-foreground/20 rounded-full transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="relative">
            <Input
              placeholder="Type to add skills..."
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && skillInput) {
                  addSkill(skillInput);
                }
              }}
              className="border-border/50 bg-background/50 focus:bg-background"
            />
            {skillInput && filteredSkillSuggestions.length > 0 && (
              <div className="absolute z-10 w-full mt-2 bg-popover border border-border rounded-xl shadow-elevated overflow-hidden animate-fade-in">
                {filteredSkillSuggestions.map(skill => (
                  <button
                    key={skill}
                    onClick={() => addSkill(skill)}
                    className="w-full px-4 py-2.5 text-left text-sm hover:bg-secondary/30 transition-colors"
                  >
                    {skill}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Experience Filter */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Minimum Experience
            </Label>
            <span className="text-sm font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
              {filters.minimumExperience} years
            </span>
          </div>
          <Slider
            value={[filters.minimumExperience]}
            onValueChange={([value]) => onFiltersChange({ ...filters, minimumExperience: value })}
            min={0}
            max={15}
            step={1}
            className="py-2"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0 years</span>
            <span>15+ years</span>
          </div>
        </div>

        {/* Location Filter */}
        <div className="space-y-3">
          <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Locations
          </Label>
          <div className="flex flex-wrap gap-2 min-h-[36px]">
            {filters.locations.map(location => (
              <Badge 
                key={location} 
                variant="secondary" 
                className="gap-1.5 bg-secondary text-secondary-foreground hover:bg-secondary/80 pr-1.5"
              >
                {location}
                <button 
                  onClick={() => removeLocation(location)} 
                  className="p-0.5 hover:bg-secondary-foreground/20 rounded-full transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="relative">
            <Input
              placeholder="Type to add locations..."
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && locationInput) {
                  addLocation(locationInput);
                }
              }}
              className="border-border/50 bg-background/50 focus:bg-background"
            />
            {locationInput && filteredLocationSuggestions.length > 0 && (
              <div className="absolute z-10 w-full mt-2 bg-popover border border-border rounded-xl shadow-elevated overflow-hidden animate-fade-in">
                {filteredLocationSuggestions.map(location => (
                  <button
                    key={location}
                    onClick={() => addLocation(location)}
                    className="w-full px-4 py-2.5 text-left text-sm hover:bg-secondary/30 transition-colors"
                  >
                    {location}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Salary Range Filter */}
        <div className="space-y-3">
          <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Max Salary Budget
          </Label>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground font-medium">$</span>
            <Input
              type="number"
              placeholder="e.g. 150,000"
              value={filters.salaryRange?.max || ''}
              onChange={(e) => {
                const value = e.target.value ? parseInt(e.target.value) : undefined;
                onFiltersChange({
                  ...filters,
                  salaryRange: value ? { min: 0, max: value } : undefined,
                });
              }}
              className="border-border/50 bg-background/50 focus:bg-background"
            />
          </div>
        </div>

        {/* Clear Filters */}
        <Button
          variant="outline"
          className="w-full border-border/50 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
          onClick={() => onFiltersChange({
            skills: [],
            minimumExperience: 0,
            locations: [],
            salaryRange: undefined,
          })}
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Clear All Filters
        </Button>
      </CardContent>
    </Card>
  );
}
