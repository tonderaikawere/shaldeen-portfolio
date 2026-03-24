export default function Footer() {
  return (
    <footer style={{
      background: 'var(--glass-bg)',
      backdropFilter: 'blur(10px)',
      borderTop: '1px solid var(--border-color)',
      padding: '3rem 0',
      textAlign: 'center',
      color: 'var(--text-muted)'
    }}>
      <div className="container flex flex-col items-center justify-center gap-4">
        <a href="#home" className="logo" style={{fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-main)', fontFamily: 'var(--font-heading)'}}>
          Shaldeen Kawere<span style={{color: 'var(--accent-light)', textShadow: '0 0 10px var(--accent-glow)'}}>.</span>
        </a>
        <p style={{fontSize: '0.95rem', marginTop: '1rem'}}>&copy; {new Date().getFullYear()} Shaldeen Dube Kawere. All rights reserved.</p>
      </div>
    </footer>
  );
}
