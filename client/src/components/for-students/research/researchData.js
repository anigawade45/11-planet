import { BookOpen, Layers, CheckCircle } from 'lucide-react';

/** Static 3-pillar mentorship data for the Research page. */
export const researchPillars = [
  {
    icon: BookOpen,
    iconColor: 'text-primary',
    title: 'Literature Mapping',
    desc: 'Learn to trace historical publications in your topic domain, identifying gaps and creating a framework of novelty that stands up to peer review.',
  },
  {
    icon: Layers,
    iconColor: 'text-neon-cyan',
    title: 'Structure & Layouts',
    desc: 'Receive formatting blueprints for LaTeX and MS Word matching strict publisher guidelines (IEEE, Springer, Elsevier, or ACM).',
  },
  {
    icon: CheckCircle,
    iconColor: 'text-indigo-400',
    title: 'Similarity Index Audit',
    desc: 'Learn paraphrasing best practices, reference formatting, and audit drafts using premium software checks to verify zero-plagiarism integrity.',
  },
];

/** Static 5-stage roadmap data for the Research page. */
export const researchStages = [
  {
    num: '01',
    title: 'Ideation & Gap Exploration',
    desc: 'Work with our mentors to query IEEE, Springer, and Scopus databases. We help you find active gaps, establish true novelty, and map out your projects thesis statement.',
  },
  {
    num: '02',
    title: 'Methodology & Equation Modeling',
    desc: 'Receive step-by-step guidance on structuring mathematical equations, database design, and mapping logic flowcharts to represent your solution scientifically.',
  },
  {
    num: '03',
    title: 'Academic Drafting (LaTeX / Word)',
    desc: 'Learn how to compose structured manuscripts (Introduction, Literature Review, Proposed Model, and Findings) using formal templates corresponding to target publishers.',
  },
  {
    num: '04',
    title: 'Plagiarism & Peer Audit',
    desc: 'Our review team conducts grammar styling audits and runs premium similarity checks (Turnitin validation) to ensure your manuscript scores safely under the 10% similarity index.',
  },
  {
    num: '05',
    title: 'Journal Recommendation & Submission',
    desc: 'Select the most appropriate indexing (SCI, Web of Science, Scopus) matching your scope. We help you construct cover letters and prepare rebuttals to address reviewer feedbacks.',
  },
];
