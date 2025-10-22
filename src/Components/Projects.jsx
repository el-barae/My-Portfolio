import { ExternalLink} from 'lucide-react';

const ProjectCard = ({ project, index }) => (
  <div 
    className={`bg-white rounded-xl border border-gray-200 hover:border-blue-300 transition-all duration-500 hover:shadow-2xl group animate-fade-in-up relative overflow-hidden ${project.featured ? 'ring-2 ring-blue-200' : ''}`}
    style={{ animationDelay: `${index * 0.1}s` }}
  >
    {/* Hover overlay */}
    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    
    <div className="p-6 relative">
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
        <a href={project.link} target="_blank" rel="noopener noreferrer">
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
      title: 'CarbonTrack - Carbon Credit Tokenization Platform',
      description: 'Blockchain-based DApp for tokenizing and trading carbon credits with ERC-20 smart contracts, marketplace features, and portfolio tracking',
      tech: ['React', 'Next.js', 'Solidity', 'Hardhat', 'Ethers.js', 'Express.js', 'MetaMask'],
      type: 'Blockchain DApp',
      duration: 'Aug - Sep 2025 (Mchain Internship)',
      featured: true
    },
    {
      title: 'AI-Powered Recruitment Platform',
      description: 'Full-stack recruitment application with AI recommendation system, microservices architecture, and secure authentication',
      tech: ['Spring Boot', 'React', 'Next.js', 'PostgreSQL', 'FastAPI', 'Docker', 'JWT'],
      type: 'Enterprise Application',
      duration: 'Sep 2023 - Jul 2024 (Diaaland IT)',
      featured: true
    },
    {
      title: 'DimaRun - Running Sports Platform',
      description: 'Comprehensive sports services platform with real-time features, OAuth2 authentication, and VPS deployment',
      tech: ['React', 'Express.js', 'PostgreSQL', 'OAuth2', 'WebSockets', 'Tailwind CSS'],
      type: 'Full Stack Web App',
      link: 'https://dimarun.com',
      featured: true
    },
    {
      title: 'Web3 E-commerce Store',
      description: 'Decentralized marketplace with cryptocurrency payments, MetaMask integration, and smart contract product management',
      tech: ['React', 'Hardhat', 'Solidity', 'Ethers.js', 'Ganache', 'IPFS', 'Tailwind CSS'],
      type: 'Blockchain DApp',
      link: 'https://blockchain-store-elbarae.vercel.app',
      featured: true
    },
    {
      title: 'Civil Engineering Training Platform',
      description: 'E-learning platform with integrated payment processing and course management system',
      tech: ['React', 'Express.js', 'PostgreSQL', 'Stripe.js', 'JWT', 'Tailwind CSS'],
      type: 'E-learning',
      link: 'https://civil-formations.vercel.app'
    },
    {
      title: 'EXNOV Company Website',
      description: 'Professional corporate website with modern design and responsive layout',
      tech: ['HTML/CSS', 'JavaScript', 'Responsive Design'],
      type: 'Corporate Website',
      link: 'https://exnov.ma'
    }
  ];
  // {
  //   title: 'OLAS Library Management System',
  //   description: 'Desktop application for library inventory management with intuitive user interface',
  //   tech: ['Java Swing', 'MySQL'],
  //   type: 'Desktop Application'
  // }
//]

  return (
    <section id="projects" className={`py-20 px-4 bg-white/50 transition-all duration-1000 ${visibleSections.has('projects') ? 'animate-fade-in-up' : 'opacity-0'}`}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          Featured Projects
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;