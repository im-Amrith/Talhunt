import { JobDescription } from './types';

const COMMON_SKILLS = [
  'JavaScript', 'TypeScript', 'React', 'Vue.js', 'Angular', 'Node.js',
  'Python', 'Java', 'C++', 'C#', 'Go', 'Rust', 'Ruby', 'PHP',
  'SQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch',
  'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform',
  'GraphQL', 'REST', 'API', 'Git', 'CI/CD', 'Jenkins', 'GitHub Actions',
  'HTML', 'CSS', 'Tailwind', 'Sass', 'Less',
  'Jest', 'Cypress', 'Testing', 'TDD', 'Agile', 'Scrum',
  'Machine Learning', 'AI', 'Data Science', 'Analytics',
  'Next.js', 'Express', 'Django', 'Flask', 'Spring',
  'Figma', 'Design', 'UI/UX', 'Webpack', 'Vite'
];

export function parseJobDescription(text: string): JobDescription {
  const normalizedText = text.toLowerCase();
  
  // Extract skills mentioned in the text
  const mentionedSkills = COMMON_SKILLS.filter(skill => 
    normalizedText.includes(skill.toLowerCase())
  );

  // Try to identify required vs preferred sections
  const requiredSection = extractSection(text, ['required', 'must have', 'essential', 'requirements']);
  const preferredSection = extractSection(text, ['preferred', 'nice to have', 'bonus', 'plus', 'optional']);

  const requiredSkills = requiredSection 
    ? COMMON_SKILLS.filter(skill => requiredSection.toLowerCase().includes(skill.toLowerCase()))
    : mentionedSkills.slice(0, Math.ceil(mentionedSkills.length * 0.6));

  const preferredSkills = preferredSection
    ? COMMON_SKILLS.filter(skill => preferredSection.toLowerCase().includes(skill.toLowerCase()))
    : mentionedSkills.filter(s => !requiredSkills.includes(s));

  // Extract experience
  const experienceMatch = normalizedText.match(/(\d+)\+?\s*(?:years?|yrs?)\s*(?:of)?\s*(?:experience|exp)/i);
  const minimumExperience = experienceMatch ? parseInt(experienceMatch[1]) : 0;

  // Extract location
  const locationMatch = text.match(/(?:location|based in|located in)[:\s]*([^,\n]+(?:,\s*[A-Z]{2})?)/i);
  const location = locationMatch ? locationMatch[1].trim() : undefined;

  // Extract salary range
  const salaryMatch = text.match(/\$(\d{1,3}(?:,\d{3})*)\s*[-–to]+\s*\$(\d{1,3}(?:,\d{3})*)/i);
  const salaryRange = salaryMatch ? {
    min: parseInt(salaryMatch[1].replace(/,/g, '')),
    max: parseInt(salaryMatch[2].replace(/,/g, ''))
  } : undefined;

  return {
    requiredSkills,
    preferredSkills,
    minimumExperience,
    location,
    salaryRange,
    rawText: text
  };
}

function extractSection(text: string, keywords: string[]): string | null {
  for (const keyword of keywords) {
    const regex = new RegExp(`${keyword}[^:]*:([\\s\\S]*?)(?=(?:preferred|nice to have|requirements|responsibilities|about|$))`, 'i');
    const match = text.match(regex);
    if (match) {
      return match[1].trim();
    }
  }
  return null;
}
