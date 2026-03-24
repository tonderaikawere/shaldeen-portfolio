import './Services.css';

export default function Services() {
  const services = [
    {
      id: "01",
      title: "Software & Mobile",
      description: "Functional, high-performance applications for iOS, Android, and web environments. Custom systems designed to streamline internal operations."
    },
    {
      id: "02",
      title: "Digital Strategy",
      description: "Marketing strategies grounded in data to expand brand presence, engage relevant audiences, and drive sustainable growth."
    },
    {
      id: "03",
      title: "Design & Print",
      description: "Professional graphic design and high-quality printing solutions that ensure corporate identity is communicated clearly and effectively."
    },
    {
      id: "04",
      title: "ICT Consulting",
      description: "Strategic guidance regarding computer science infrastructure, helping organizations adopt the right technology for their specific needs."
    }
  ];

  return (
    <section id="expertise" className="expertise-section">
      <div className="container">
        <div className="section-header animate-fade-in">
          <h2 className="section-title">Areas of Expertise</h2>
          <p className="section-subtitle">
            A focused suite of technical and creative services.
          </p>
        </div>

        <div className="expertise-list">
          {services.map((service, index) => (
            <div key={service.id} className={`expertise-item animate-fade-in delay-${(index + 1) * 100}`}>
              <div className="expertise-id">{service.id}</div>
              <div className="expertise-content">
                <h3 className="expertise-title">{service.title}</h3>
                <p className="expertise-description">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
