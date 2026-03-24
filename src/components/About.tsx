import './About.css';

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-header animate-fade-in delay-100">
            <h2 className="section-title">Leadership & Vision</h2>
            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">2024</span>
                <span className="stat-label">Founded</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">Multi</span>
                <span className="stat-label">Disciplined</span>
              </div>
            </div>
          </div>
          
          <div className="about-content animate-fade-in delay-300">
            <p className="lead-text">
              My vision is to establish Kawerify Tech as a leading technology and education hub in Zimbabwe and beyond, creating opportunities, driving progress, and transforming lives.
            </p>
            <div className="about-text-body glass-panel" style={{padding: '2rem', borderLeft: '4px solid rgba(255,255,255,0.1)'}}>
              <p>
                As Co-Founder and CEO, I play an active and hands-on role across all departments within the organization, including software development, digital marketing, graphic design, printing, and broader computer science and technology operations. 
              </p>
              <p>
                My leadership style is centered on excellence, creativity, and strategic growth, ensuring that Kawerify Tech consistently delivers high-quality, modern solutions tailored to meet the needs of individuals, businesses, and institutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
