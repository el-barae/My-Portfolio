import { ExternalLink} from 'lucide-react';

const ProjectCard = ({ project, index }) => (
  <div 
    className={`bg-white rounded-xl border border-gray-200 hover:border-blue-300 transition-all duration-500 hover:shadow-2xl group animate-fade-in-up relative overflow-hidden ${project.featured ? 'ring-2 ring-blue-200' : ''}`}
    style={{ animationDelay: `${index * 0.1}s` }}
  >
    {/* Hover overlay */}
    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    
    <div className={`p-6 relative ${project.featured ? 'pt-9' : ''}`}>
      {project.featured && (
        <div className="absolute top-0 right-0 bg-gradient-to-l from-blue-500 to-cyan-500 text-white px-3 py-1 text-xs rounded-bl-lg animate-pulse">
          Featured
        </div>
      )}
      
      <div className="flex justify-between items-start mb-4">
        <span className="px-3 py-1 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 text-xs rounded-full font-medium group-hover:animate-pulse">
          {project.type}
        </span>
          {project.link && (
        <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={project.linkLabel || `Open ${project.title}`}>
            <ExternalLink className="text-gray-400 group-hover:text-blue-500 transition-all duration-300 group-hover:scale-110 cursor-pointer" size={20} />
        </a>
         )}
      </div>
      
      <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-600 transition-colors duration-300">
        {project.title}
      </h3>
      <p className="text-gray-600 mb-4 text-sm leading-relaxed">
        {project.description}
      </p>
      
      {project.duration && (
        <p className="text-xs text-blue-600 mb-4 font-medium">{project.duration}</p>
      )}
      
      <div className="flex flex-wrap gap-2">
        {project.tech.map((tech, techIndex) => (
          <span 
            key={techIndex} 
            className="px-3 py-1 bg-gray-100 hover:bg-blue-50 text-xs rounded-full text-gray-700 hover:text-blue-700 transition-colors duration-300 cursor-default"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  </div>
);

// Projects Section Component
const ProjectsSection = ({ visibleSections }) => {
  const projects = [
    {
      title: 'MedIQ – Medical Study Platform',
      description: 'Full-stack learning platform for medical students with collaborative study tools and a RAG tutor. The tutor uses MCP to retrieve biomedical articles from PubMed in real time. The platform runs on AWS.',
      tech: ['Spring Boot', 'Spring AI', 'Angular', 'PostgreSQL', 'pgvector', 'Redis', 'MCP', 'Amazon S3', 'Elastic Beanstalk', 'Amazon Bedrock'],
      type: 'AI Web App',
      link: 'https://mediq.fwh.is',
      featured: true
    },
    {
      title: 'Video Analysis & Facial Recognition',
      description: 'Low-latency desktop application for real-time facial recognition and pedestrian tracking. It supports biometric enrollment, MTCNN face alignment, and FaceNet feature extraction.',
      tech: ['Python', 'PyQt5', 'OpenCV', 'PyTorch', 'FaceNet', 'MTCNN', 'SQLite'],
      type: 'Computer Vision',
      link: 'https://github.com/el-barae/face-recognization-app',
      linkLabel: 'View Video Analysis & Facial Recognition on GitHub'
    },
    {
      title: 'Big Data Climate Analysis',
      description: 'Distributed pipeline for processing climate datasets from 1994 to 2015. MapReduce jobs on an HDFS cluster aggregate data by geographic area and detect anomalies.',
      tech: ['Java', 'Hadoop', 'HDFS', 'MapReduce'],
      type: 'Big Data',
      link: 'https://github.com/el-barae/hadoop-climate-analysis',
      linkLabel: 'View Big Data Climate Analysis on GitHub'
    },
    {
      title: 'SAHTY RIS – Radiology Information System',
      description: 'Full-featured RIS with DICOM/PACS integration, deployed at Mohammed VI International University Hospital in Rabat.',
      tech: ['Spring Boot', 'Vaadin Flow', 'PostgreSQL', 'DICOM', 'dcm4chee', 'OHIF Viewer', 'WebSockets', 'Docker'],
      type: 'Healthcare Application',
      featured: true
    },
    {
      title: 'CarbonTrack – Carbon Credit Tokenization',
      description: 'Blockchain DApp for tokenizing and trading carbon credits (ERC-20) with smart contracts and MetaMask integration.',
      tech: ['React', 'Solidity', 'Hardhat', 'Ethers.js', 'Express.js', 'MetaMask'],
      type: 'Blockchain DApp',
      duration: 'Aug – Oct 2025 (Mchain)',
      featured: true
    },
    {
      title: 'AI-Powered Recruitment Platform',
      description: 'Recruitment web app with AI recommendations, microservices, Kafka, and CI/CD.',
      tech: ['Spring Boot', 'React', 'FastAPI', 'PostgreSQL', 'Kafka', 'Docker', 'GitLab CI/CD'],
      type: 'Enterprise Application',
      duration: 'Sep 2023 - Jul 2024 (Diaaland)',
      featured: true
    },
    {
      title: 'DimaRun – Running Content & Coaching',
      description: 'VPS-hosted platform for publishing running articles, sharing training plans, and helping coaches track their clients’ progress.',
      tech: ['React', 'Express.js', 'PostgreSQL', 'Tailwind CSS', 'OAuth2', 'WebSockets', 'Nginx', 'GitHub Actions'],
      type: 'Full Stack Web App',
      link: 'https://dimarun.com'
    },
    {
      title: 'Civil Engineering Training Platform',
      description: 'E-learning platform with Stripe payments and secure authentication.',
      tech: ['React', 'Express.js', 'PostgreSQL', 'Stripe.js', 'JWT', 'Tailwind CSS'],
      type: 'E-learning',
      link: 'https://civil-formations.vercel.app'
    }
  ];

  return (
    <section id="projects" className={`py-20 px-4 bg-white/50 transition-all duration-1000 ${visibleSections.has('projects') ? 'animate-fade-in-up' : 'opacity-0'}`}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          Featured Projects
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;