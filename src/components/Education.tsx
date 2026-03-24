import './Education.css';

export default function Education() {
  return (
    <section id="education" className="education-section">
      <div className="container">
        <div className="education-layout">
          <div className="education-content animate-fade-in">
            <h2 className="section-title">Education Initiatives</h2>
            <p className="education-lead">
              Beyond technology operations, my commitment extends directly to educational development across Kawerify Tech.
            </p>
            <div className="education-text">
              <p>
                Structured, quality education is essential for navigating today’s digital landscape. We oversee programs that span preschool to adult learning, keeping digital literacy and practical skills at the forefront.
              </p>
              <p>
                Our objective is not simply to teach technology, but to bridge the gap between traditional learning environments and modern technological requirements, giving learners the practical tools they need to succeed.
              </p>
            </div>
            
            <ul className="education-points delay-200 animate-fade-in">
              <li>Comprehensive Learning Levels</li>
              <li>Practical Digital Literacy</li>
              <li>Technology Integration</li>
              <li>Adult Tech Education</li>
            </ul>
          </div>
          
          <div className="education-visual animate-fade-in delay-300">
            <img src="/education_tech.jpg" alt="Educational Technology Hub" className="edu-image" />
          </div>
        </div>
      </div>
    </section>
  );
}
