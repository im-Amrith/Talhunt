import { Candidate, JobDescription, RecruiterFilters, CandidateScore, RankingResult } from './types';

const WEIGHTS = {
  requiredSkills: 0.5,
  preferredSkills: 0.2,
  experience: 0.3,
};

export function filterAndRankCandidates(
  candidates: Candidate[],
  jobDescription: JobDescription,
  filters: RecruiterFilters
): RankingResult {
  const totalCandidates = candidates.length;
  
  // Apply hard filters
  const filteredCandidates = candidates.filter(candidate => {
    // Experience filter
    if (candidate.yearsOfExperience < filters.minimumExperience) {
      return false;
    }

    // Location filter (if specified)
    if (filters.locations.length > 0) {
      const candidateLocation = candidate.location.toLowerCase();
      const matchesLocation = filters.locations.some(loc => 
        candidateLocation.includes(loc.toLowerCase()) || 
        loc.toLowerCase() === 'remote' && candidateLocation.includes('remote')
      );
      if (!matchesLocation) {
        return false;
      }
    }

    // Salary filter (if specified)
    if (filters.salaryRange && candidate.salaryExpectation) {
      if (candidate.salaryExpectation > filters.salaryRange.max) {
        return false;
      }
    }

    return true;
  });

  // Score remaining candidates
  const scoredCandidates: CandidateScore[] = filteredCandidates.map(candidate => {
    return scoreCandidate(candidate, jobDescription, filters);
  });

  // Sort by total score (descending)
  scoredCandidates.sort((a, b) => b.totalScore - a.totalScore);

  return {
    rankedCandidates: scoredCandidates,
    totalCandidates,
    filteredOut: totalCandidates - filteredCandidates.length,
  };
}

function scoreCandidate(
  candidate: Candidate,
  jobDescription: JobDescription,
  filters: RecruiterFilters
): CandidateScore {
  const candidateSkillsLower = candidate.skills.map(s => s.toLowerCase());

  // Required skills matching
  const requiredSkillsToCheck = filters.skills.length > 0 
    ? filters.skills 
    : jobDescription.requiredSkills;
  
  const matchedRequiredSkills = requiredSkillsToCheck.filter(skill =>
    candidateSkillsLower.includes(skill.toLowerCase())
  );
  const missingRequiredSkills = requiredSkillsToCheck.filter(skill =>
    !candidateSkillsLower.includes(skill.toLowerCase())
  );
  
  const requiredSkillsMatch = requiredSkillsToCheck.length > 0
    ? matchedRequiredSkills.length / requiredSkillsToCheck.length
    : 1;

  // Preferred skills matching
  const matchedPreferredSkills = jobDescription.preferredSkills.filter(skill =>
    candidateSkillsLower.includes(skill.toLowerCase())
  );
  
  const preferredSkillsMatch = jobDescription.preferredSkills.length > 0
    ? matchedPreferredSkills.length / jobDescription.preferredSkills.length
    : 1;

  // Experience matching
  const minExp = filters.minimumExperience || jobDescription.minimumExperience;
  let experienceMatch: number;
  let experienceFit: 'under' | 'exact' | 'over';

  if (candidate.yearsOfExperience < minExp) {
    experienceMatch = candidate.yearsOfExperience / minExp;
    experienceFit = 'under';
  } else if (candidate.yearsOfExperience <= minExp + 3) {
    experienceMatch = 1;
    experienceFit = 'exact';
  } else {
    // Slightly lower score for overqualified candidates
    experienceMatch = 0.9;
    experienceFit = 'over';
  }

  // Calculate total score
  const totalScore = 
    (requiredSkillsMatch * WEIGHTS.requiredSkills) +
    (preferredSkillsMatch * WEIGHTS.preferredSkills) +
    (experienceMatch * WEIGHTS.experience);

  return {
    candidate,
    totalScore: Math.min(1, Math.max(0, totalScore)),
    requiredSkillsMatch,
    preferredSkillsMatch,
    experienceMatch,
    matchedRequiredSkills,
    matchedPreferredSkills,
    missingRequiredSkills,
    experienceFit,
  };
}
