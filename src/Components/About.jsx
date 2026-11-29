import { Award, Download, GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';

const education = [
  {
    period: '2024 – 2026',
    title: 'Master’s in Computer Engineering',
    school: 'Faculty of Sciences, Tétouan · Grade: 15.7/20',
    details: 'Software Engineering and Information Systems',
    courses: 'Distributed Java and JEE Architectures, Software Engineering, Full-Stack Mobile Development, Data Warehousing and Business Intelligence, Advanced Databases, and Image Processing.'
  },
  {
    period: '2020 – 2024',
    title: 'Bachelor’s in Mathematical and Computer Sciences',
    school: 'Faculty of Sciences, Tétouan'
  },
  {
    period: '2017 – 2020',
    title: 'Baccalaureate in Mathematical Sciences B',
    school: 'Lycée Hassan II, Tétouan · French option'
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="section section-about" aria-labelledby="about-title">
      <div className="page-frame about-layout">
        <div>
          <SectionHeading section="about" title="About me" />
          <div className="about-copy" data-reveal>
            <p>I’m a software engineer from Tétouan, Morocco, with a Master’s in Computer Engineering specializing in Software Engineering and Information Systems.</p>
            <p>I build and deploy full-stack applications, from a radiology information system used in production to a workspace for invoicing and AI-assisted reporting. I work with Java, Node.js, React, and Python, with a focus on applied AI and DevOps.</p>
          </div>
          <div className="certifications" data-reveal>
            <h3><Award size={21} aria-hidden="true" />Certifications</h3>
            <div className="certification">
              <div><h4>Introduction to Cybersecurity</h4><p>Cisco</p></div>
              <a className="icon-button" href="/ElBaraeAKACHAR_CertificateCybersecurity.pdf" download aria-label="Download Cisco certificate"><Download size={17} aria-hidden="true" /></a>
            </div>
            <div className="certification">
              <div><h4>Scrum Fundamentals Certified</h4><p>SCRUMstudy</p></div>
              <a className="icon-button" href="/ScrumFundamentalsCertified-ElBaraeAkachar-1053607.pdf" download aria-label="Download Scrum certificate"><Download size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <div className="education" data-reveal>
          <h3><GraduationCap size={22} aria-hidden="true" />Education</h3>
          <ol>
            {education.map(({ period, title, school, details, courses }) => (
              <li key={title}>
                <p className="education-period">{period}</p>
                <h4>{title}</h4>
                <p>{school}</p>
                {details && <p className="education-description">{details}</p>}
                {courses && <p className="education-courses"><strong>Key courses</strong> {courses}</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
