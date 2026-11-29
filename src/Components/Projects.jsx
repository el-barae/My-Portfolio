import { Activity, ArrowUpRight, BookOpen, CloudSun, GraduationCap, Leaf, ScanFace, Timer, UsersRound } from 'lucide-react';
import SectionHeading from './SectionHeading';

const projects = [
  {
    title: 'MedIQ – Medical Study Platform',
    icon: BookOpen,
    accent: 'blue',
    featured: true,
    description: 'Full-stack learning platform for medical students with collaborative study tools and a RAG tutor. The tutor uses MCP to retrieve biomedical articles from PubMed in real time. The platform runs on AWS.',
    tech: ['Spring Boot', 'Spring AI', 'Angular', 'PostgreSQL', 'pgvector', 'Redis', 'MCP', 'Amazon S3', 'Elastic Beanstalk', 'Amazon Bedrock'],
    type: 'AI Web App',
    link: 'https://mediq.fwh.is'
  },
  {
    title: 'Video Analysis & Facial Recognition',
    icon: ScanFace,
    accent: 'blue',
    description: 'Low-latency desktop application for real-time facial recognition and pedestrian tracking. It supports biometric enrollment, MTCNN face alignment, and FaceNet feature extraction.',
    tech: ['Python', 'PyQt5', 'OpenCV', 'PyTorch', 'FaceNet', 'MTCNN', 'SQLite'],
    type: 'Computer Vision',
    link: 'https://github.com/el-barae/face-recognization-app',
    linkLabel: 'View Video Analysis & Facial Recognition on GitHub'
  },
  {
    title: 'Big Data Climate Analysis',
    icon: CloudSun,
    accent: 'cyan',
    description: 'Distributed pipeline for processing climate datasets from 1994 to 2015. MapReduce jobs on an HDFS cluster aggregate data by geographic area and detect anomalies.',
    tech: ['Java', 'Hadoop', 'HDFS', 'MapReduce'],
    type: 'Big Data',
    link: 'https://github.com/el-barae/hadoop-climate-analysis',
    linkLabel: 'View Big Data Climate Analysis on GitHub'
  },
  {
    title: 'SAHTY RIS – Radiology Information System',
    icon: Activity,
    accent: 'cyan',
    featured: true,
    anchor: '#fekra-systems',
    description: 'Full-featured RIS with DICOM/PACS integration, deployed at Mohammed VI International University Hospital in Rabat.',
    tech: ['Spring Boot', 'Vaadin Flow', 'PostgreSQL', 'DICOM', 'dcm4chee', 'OHIF Viewer', 'WebSockets', 'Docker'],
    type: 'Healthcare Application'
  },
  {
    title: 'CarbonTrack – Carbon Credit Tokenization',
    icon: Leaf,
    accent: 'cyan',
    description: 'Blockchain DApp for tokenizing and trading carbon credits (ERC-20) with smart contracts and MetaMask integration.',
    tech: ['React', 'Solidity', 'Hardhat', 'Ethers.js', 'Express.js', 'MetaMask'],
    type: 'Blockchain DApp',
    duration: 'Aug – Oct 2025 (Mchain)'
  },
  {
    title: 'AI-Powered Recruitment Platform',
    icon: UsersRound,
    accent: 'blue',
    description: 'Recruitment web app with AI recommendations, microservices, Kafka, and CI/CD.',
    tech: ['Spring Boot', 'React', 'FastAPI', 'PostgreSQL', 'Kafka', 'Docker', 'GitLab CI/CD'],
    type: 'Enterprise Application',
    duration: 'Sep 2023 - Jul 2024 (Diaaland)'
  },
  {
    title: 'DimaRun – Running Content & Coaching',
    icon: Timer,
    accent: 'blue',
    description: 'VPS-hosted platform for publishing running articles, sharing training plans, and helping coaches track their clients’ progress.',
    tech: ['React', 'Express.js', 'PostgreSQL', 'Tailwind CSS', 'OAuth2', 'WebSockets', 'Nginx', 'GitHub Actions'],
    type: 'Full Stack Web App',
    link: 'https://dimarun.com'
  },
  {
    title: 'Civil Engineering Training Platform',
    icon: GraduationCap,
    accent: 'blue',
    description: 'E-learning platform with Stripe payments and secure authentication.',
    tech: ['React', 'Express.js', 'PostgreSQL', 'Stripe.js', 'JWT', 'Tailwind CSS'],
    type: 'E-learning',
    link: 'https://civil-formations.vercel.app'
  }
];

function ProjectCard({ project, index }) {
  const Icon = project.icon;
  const destination = project.link || project.anchor;
  const behavior = project.link ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  const linkLabel = project.linkLabel || (project.link ? `Open ${project.title}` : `Read about ${project.title} in Experience`);

  return (
    <article className={`project-card accent-${project.accent}`} data-reveal style={{ '--reveal-delay': `${(index % 3) * 65}ms` }}>
      <div className="project-body">
        <div className="project-meta">
          <p className="project-type"><Icon size={18} aria-hidden="true" />{project.type}</p>
          {destination && (
            <a className="icon-button project-link" href={destination} aria-label={linkLabel} {...behavior}>
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          )}
        </div>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        {project.duration && <p className="project-duration">{project.duration}</p>}
        <ul className="tag-list" aria-label="Technologies">
          {project.tech.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="section section-projects" aria-labelledby="projects-title">
      <div className="page-frame">
        <SectionHeading section="projects" title="Selected projects" />
        <div className="projects-featured">
          {projects.filter(({ featured }) => featured).map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
        </div>
        <div className="projects-grid">
          {projects.filter(({ featured }) => !featured).map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
        </div>
      </div>
    </section>
  );
}
