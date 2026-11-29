import { ArrowDown, ArrowUpRight, Code2, Database, Download, MapPin, Sparkles, Zap } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="page-frame">
        <div className="portrait-stage hero-enter">
          <Code2 className="hero-icon hero-icon-code" aria-hidden="true" />
          <Database className="hero-icon hero-icon-data" aria-hidden="true" />
          <Zap className="hero-icon hero-icon-zap" aria-hidden="true" />
          <Sparkles className="hero-icon hero-icon-sparkles" aria-hidden="true" />
          <img src="/elbarae.jpeg" alt="El Barae Akachar" width="413" height="413" fetchPriority="high" />
        </div>
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-enter gradient-text">El Barae Akachar</h1>
          <p className="hero-role hero-enter">Full-stack software engineer</p>
          <p className="hero-summary hero-enter">
            I design, build, and deploy web applications that solve real-world problems across different industries.
          </p>
          <div className="hero-actions hero-enter">
            <a className="button button-primary" href="#projects">View my work <ArrowDown size={17} aria-hidden="true" /></a>
            <a className="button button-outline" href="#contact">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <div className="hero-meta hero-enter">
            <span><MapPin size={16} aria-hidden="true" /> Tétouan, Morocco</span>
            <a className="text-link" href="/El_Barae_AKACHAR_CV.pdf" download>Download CV <Download size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
