import { Star } from 'lucide-react';

const TestimonialCard = ({ testimonial, index }) => (
  <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 group">
    <div className="flex items-center mb-4">
      {[...Array(testimonial.rating)].map((_, i) => (
        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current group-hover:animate-pulse" />
      ))}
    </div>
    <p className="text-gray-600 italic mb-4">"{testimonial.content}"</p>
    <div>
      <p className="font-semibold text-gray-800">{testimonial.name}</p>
      <p className="text-sm text-blue-600">{testimonial.role}</p>
    </div>
  </div>
);

// Experience Section Component
const ExperienceSection = ({ visibleSections }) => {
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
        'El Barae actively contributed to the CarbonTrack project, showing strong technical skills, autonomy, and analytical mindset.',
      rating: 5
    },
    {
      name: 'Diaa Alhak El Fallous',
      role: 'Diaaland IT',
      content:
        'El Barae demonstrated exceptional technical skills and dedication during his internship.',
      rating: 5
    }
  ];


  return (
    <section id="experience" className={`py-20 px-4 transition-all duration-1000 ${visibleSections.has('experience') ? 'animate-fade-in-up' : 'opacity-0'}`}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          Professional Experience
        </h2>
        
        <div className="max-w-4xl mx-auto">
          {experience.map((exp) => (
            <div key={exp.company} className="bg-white rounded-xl border border-gray-200 p-8 mb-8 shadow-lg hover:shadow-2xl transition-all duration-500 animate-slide-in-up group relative overflow-hidden">
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-cyan-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative">
                <header className="mb-6">
                  <h3 className="text-2xl font-semibold text-blue-600 mb-2">{exp.role}</h3>
                  <p className="text-xl text-gray-800 mb-2 font-medium">{exp.company}</p>
                  <p className="text-blue-500 font-medium">{exp.period}</p>
                </header>

                <p className="text-gray-600 leading-relaxed">{exp.description}</p>

                {exp.achievements && (
                  <ul className="space-y-3 mt-4">
                    {exp.achievements.map((achievement) => (
                      <li key={achievement} className="flex items-start">
                        <span aria-hidden="true" className="w-3 h-3 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full mt-2 mr-4 flex-shrink-0" />
                        <span className="text-gray-700">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <ul aria-label="Technologies" className="flex flex-wrap gap-2 mt-6">
                  {exp.stack.map((tech) => (
                    <li key={tech} className="px-3 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-center mb-8 text-gray-800">What People Say</h3>
          <div className="grid md:grid-cols-1 gap-8 max-w-2xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;