export interface Candidate {
  id: string;
  name: string;
  email: string;
  skills: string[];
  yearsOfExperience: number;
  location: string;
  salaryExpectation?: number;
  resumeText: string;
  avatar?: string;
}

export interface JobDescription {
  requiredSkills: string[];
  preferredSkills: string[];
  minimumExperience: number;
  location?: string;
  salaryRange?: {
    min: number;
    max: number;
  };
  rawText: string;
}

export interface RecruiterFilters {
  skills: string[];
  minimumExperience: number;
  locations: string[];
  salaryRange?: {
    min: number;
    max: number;
  };
}

export interface CandidateScore {
  candidate: Candidate;
  totalScore: number;
  requiredSkillsMatch: number;
  preferredSkillsMatch: number;
  experienceMatch: number;
  matchedRequiredSkills: string[];
  matchedPreferredSkills: string[];
  missingRequiredSkills: string[];
  experienceFit: 'under' | 'exact' | 'over';
}

export interface RankingResult {
  rankedCandidates: CandidateScore[];
  totalCandidates: number;
  filteredOut: number;
}
