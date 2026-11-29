import { Blocks, Braces, Cloud, Database, Globe2, HeartPulse, LayoutTemplate, Server, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';

const skills = {
  'Programming Languages': ['C/C++', 'Python', 'Java', 'JavaScript', 'SQL', 'C#', 'Solidity', 'HTML/CSS'],
  'Frontend': ['React', 'Angular', 'Next.js', 'Vaadin Flow', 'Tailwind CSS'],
  'Backend': ['Spring Boot, Spring MVC, Spring Security', 'Java EE (JEE)', 'Node.js and Express.js', 'FastAPI', '.NET Core', 'JPA/Hibernate', 'REST APIs', 'Microservices', 'JWT', 'Kafka', 'WebSockets'],
  'Data & Big Data': ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'pgvector', 'Hadoop', 'HDFS', 'MapReduce'],
  'AI & Computer Vision': ['Spring AI', 'LangChain', 'RAG', 'MCP', 'Hugging Face', 'PyTorch', 'sentence-transformers', 'scikit-learn', 'pandas', 'OpenCV'],
  'DevOps & Cloud': ['Git and GitHub', 'GitHub Actions', 'GitLab CI/CD', 'Make/CMake', 'Docker', 'Terraform', 'AWS (EC2, S3, IAM, Elastic Beanstalk, Bedrock)', 'Google Cloud', 'Nginx'],
  'Healthcare & Methods': ['DICOM', 'PACS', 'RIS', 'dcm4chee', 'OHIF', 'Agile/Scrum'],
  'Blockchain & Web3': ['Solidity', 'Hardhat', 'Ethers.js', 'MetaMask', 'ERC-20 Tokens']
};

const icons = {
  'Programming Languages': Braces,
  'Frontend': LayoutTemplate,
  'Backend': Server,
  'Data & Big Data': Database,
  'AI & Computer Vision': Sparkles,
  'DevOps & Cloud': Cloud,
  'Healthcare & Methods': HeartPulse,
  'Blockchain & Web3': Blocks
};

export default function SkillsSection() {
  return (
    <section id="skills" className="section section-skills" aria-labelledby="skills-title">
      <div className="page-frame">
        <SectionHeading section="skills" title="Technical skills" />
        <div className="skills-grid">
          {Object.entries(skills).map(([category, items], index) => {
            const Icon = icons[category];
            return (
              <article key={category} className="skill-card" data-reveal style={{ '--reveal-delay': `${(index % 4) * 55}ms` }}>
                <h3><Icon size={20} aria-hidden="true" />{category}</h3>
                <ul className="tag-list">{items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </article>
            );
          })}
        </div>
        <div className="language-bar" data-reveal>
          <h3><Globe2 size={20} aria-hidden="true" />Languages</h3>
          <dl>
            <div><dt>Arabic</dt><dd>Native</dd></div>
            <div><dt>French</dt><dd>B2</dd></div>
            <div><dt>English</dt><dd>B2</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
