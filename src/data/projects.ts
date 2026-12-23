export interface Project { name: string; kind: string; summary: string; features: string[]; stack: string[]; live: string; code: string; image?: string }
export const projects: Project[] = [
  { name: 'The Challenge App', kind: 'Productivity app',
    summary: 'Take on personal challenges, track milestones, keep a bucket list and build consistency, all in a minimal dark interface.',
    features: ['Challenge management', 'Milestone tracking', 'Bucket list', 'Stopwatch', 'Notes', 'Saved in local storage'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Local Storage'],
    image: '/challenge.png',
    live: 'https://thechallengeapp.netlify.app/', code: 'https://github.com/heyabhijeet1/challenge' },
  { name: 'Interview AI', kind: 'AI-powered full stack application',
    summary: 'Turns a job description and your background into a focused interview preparation plan.',
    features: ['Role match score and skill gaps', 'Technical and behavioral questions with answer guidance', 'Day-by-day preparation roadmap', 'Tailored resume as a PDF', 'Guest and account sign-in'],
    stack: ['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Google GenAI', 'Tailwind CSS', 'Git'],
    image: '/interview-ai.png',
    live: 'https://interview-ai-fullstack-project-1.onrender.com/', code: 'https://github.com/heyabhijeet1/Interview-AI-Fullstack-Project' },
]
