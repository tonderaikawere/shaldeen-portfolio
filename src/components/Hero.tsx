import { ArrowRight } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <h1 className="hero-title">
            Shaldeen D Kawere 
            <span className="hero-title-sub text-blue">
              (Mrs. S. Kawere)
            </span>
          </h1>
          <p className="hero-subtitle text-accent-light flex items-center gap-2">
            <span className="inline-block w-8 h-1 bg-accent-light mr-2 rounded-full"></span>
            Co-Founder & CEO, Kawerify Tech
          </p>
          <div className="hero-description text-muted">
            <p>Driving digital transformation and educational excellence. I build scalable technology solutions that solve real-world problems and empower communities across Zimbabwe and beyond.</p>
          </div>
          <div className="hero-actions delay-200">
            <a href="#contact" className="btn btn-primary">
              Contact me
            </a>
            <a href="#expertise" className="btn btn-outline">
              Expertise <ArrowRight size={18} className="ml-2" />
            </a>
          </div>
        </div>
        
        <div className="hero-visual animate-fade-in delay-300">
          <div className="image-wrapper animate-float">
            <img src="/ceo_portrait.jpeg" alt="Shaldeen Dube Kawere" className="hero-image" />
          </div>
        </div>
      </div>
    </section>
  );
}
