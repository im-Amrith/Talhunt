import React from 'react';
import { Check, X, Star } from 'lucide-react';

interface SkillTagProps {
  skill: string;
  type: 'match' | 'missing' | 'preferred';
}

export function SkillTag({ skill, type }: SkillTagProps) {
  const config = {
    match: {
      className: 'skill-tag skill-tag-match',
      icon: <Check className="w-3 h-3 mr-1" />,
    },
    missing: {
      className: 'skill-tag skill-tag-missing',
      icon: <X className="w-3 h-3 mr-1" />,
    },
    preferred: {
      className: 'skill-tag skill-tag-preferred',
      icon: <Star className="w-3 h-3 mr-1" />,
    },
  };

  const { className, icon } = config[type];

  return (
    <span className={className}>
      {icon}
      {skill}
    </span>
  );
}
