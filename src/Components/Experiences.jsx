import { Quote } from 'lucide-react';
import SectionHeading from './SectionHeading';

const experience = [
  {
    role: 'Software Engineer (Freelance)',
    company: 'Exnov BET – Tanger, Morocco',
    period: 'Jul 2026 – Oct 2026',
    description: 'Built a multi-service workspace for invoicing, AI-assisted report and technical specification (CPS) generation, 2D plans, and project management.',
    stack: ['Next.js', 'PostgreSQL', 'Google Drive API', 'Puppeteer', 'Better Auth', 'Amazon Bedrock', 'MCP']
  },
  {
    role: 'Software Engineer (Internship)',
    company: 'Fekra Systems – Rabat, Morocco',
    id: 'fekra-systems',
    period: 'Jan 2026 – Jul 2026',
    description: 'Designed SAHTY RIS end to end and deployed it in production at Mohammed VI International University Hospital in Rabat.',
    achievements: [
      'Integrated DICOM/PACS using dcm4chee and OHIF, with real-time WebSocket synchronization and Google Cloud backups.',
      'Built a C++ imaging modality simulator with DCMTK and Make/CMake.',
      'Built a FastAPI and LangChain service that sends DICOM images to Gemini to draft radiology reports in French and English.',
      'Collaborated with radiologists to refine the workflow and user experience.'
    ],
    stack: ['Spring Boot', 'Vaadin Flow', 'PostgreSQL', 'DICOM', 'WebSockets', 'Docker', 'Google Cloud', 'FastAPI', 'LangChain', 'Gemini API', 'C++', 'DCMTK', 'Make/CMake']
  },
  {
    role: 'Software Engineer (Internship)',
    company: 'Mchain – Rabat, Morocco',
    period: 'Aug 2025 – Oct 2025',
    description: 'Built CarbonTrack, a Web3 platform that tokenizes carbon credits with ERC-20 smart contracts.',
    achievements: [
      'Developed and deployed ERC-20 smart contracts for carbon credit tokenization.',
      'Built a React DApp with Ethers.js and MetaMask for decentralized trading.',
      'Implemented marketplace features for creating, buying, and cancelling tokenized credits.'
    ],
    stack: ['React', 'Solidity', 'Hardhat', 'Ethers.js', 'Express.js', 'MetaMask', 'GitHub']
  },
  {
    role: 'Software Developer (Freelance)',
    company: 'DimaRun – Running Content & Coaching Platform',
    period: 'Sep 2024 – Jun 2025',
    description: 'Delivered and deployed a client platform on a VPS for publishing articles, sharing training plans, and tracking runners’ progress with coaches.',
    stack: ['React', 'Express.js', 'Tailwind CSS', 'PostgreSQL', 'Nginx', 'GitHub Actions', 'WebSockets', 'OAuth2']
  },
  {
    role: 'Software Developer',
    company: 'Diaaland – Tétouan, Morocco',
    period: 'Sep 2023 – Jul 2024',
    description: 'Developed an AI-powered recruitment platform that helps recruiters match and filter candidates.',
    achievements: [
      'Built the matching engine with FastAPI, Hugging Face, and sentence-transformers.',
      'Designed loosely coupled Spring Boot microservices communicating through Kafka and secured with JWT.',
      'Automated deployments with GitLab CI/CD and Docker, with Nginx as a reverse proxy.'
    ],
    stack: ['Spring Boot', 'React', 'FastAPI', 'Hugging Face', 'sentence-transformers', 'scikit-learn', 'pandas', 'PostgreSQL', 'Kafka', 'Docker', 'GitLab CI/CD', 'Nginx']
  }
];

const testimonials = [
  {
    name: 'Saber Hanor',
    role: 'Mchain',
    content:
      'El Barae actively contributed to the CarbonTrack project, showing strong technical skills, autonomy, and analytical mindset.'
  },
  {
    name: 'Diaa Alhak El Fallous',
    role: 'Diaaland IT',
    content:
      'El Barae demonstrated exceptional technical skills and dedication during his internship.'
  }
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="section section-experience" aria-labelledby="experience-title">
      <div className="page-frame">
        <SectionHeading section="experience" title="Professional experience" />
        <ol className="experience-list">
          {experience.map((entry) => (
            <li key={entry.company} id={entry.id} className="experience-entry" data-reveal>
              <p className="experience-period">{entry.period}</p>
              <article className="experience-detail">
                <h3>{entry.company}</h3>
                <p className="experience-role">{entry.role}</p>
                <p>{entry.description}</p>
                {entry.achievements && (
                  <ul className="achievement-list">
                    {entry.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
                  </ul>
                )}
                <ul className="tag-list" aria-label="Technologies">
                  {entry.stack.map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
              </article>
            </li>
          ))}
        </ol>
        <h3 className="subsection-title" data-reveal>Recommendations</h3>
        <div className="recommendations">
          {testimonials.map(({ name, role, content }) => (
            <figure className="recommendation" key={name} data-reveal>
              <Quote size={23} aria-hidden="true" />
              <blockquote>{content}</blockquote>
              <figcaption><strong>{name}</strong><span>{role}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
