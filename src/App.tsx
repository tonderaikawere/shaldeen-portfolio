import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Stars from './components/Stars';

function App() {
  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    };
    
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Small timeout ensures DOM layout is complete before observing
    setTimeout(() => {
      document.querySelectorAll('.animate-fade-in').forEach((el) => {
        observer.observe(el);
      });
    }, 100);
    
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Stars />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
