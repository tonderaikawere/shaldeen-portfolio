import { useMemo } from 'react';
import './Stars.css';

const generateShadows = (count: number) => {
  const shadows = [];
  for (let i = 0; i < count; i++) {
    // 2500x2500 bounding box
    const x = Math.floor(Math.random() * 2500);
    const y = Math.floor(Math.random() * 2500);
    shadows.push(`${x}px ${y}px var(--star-color)`);
  }
  return shadows.join(', ');
};

export default function Stars() {
  const shadowsSmall = useMemo(() => generateShadows(200), []);
  const shadowsMedium = useMemo(() => generateShadows(100), []);
  const shadowsLarge = useMemo(() => generateShadows(40), []);

  return (
    <div className="stars-wrapper">
      <div className="star-group star-small-group">
        <div className="star-layer star-small" style={{ boxShadow: shadowsSmall }}></div>
        <div className="star-layer star-small" style={{ boxShadow: shadowsSmall, top: '2500px' }}></div>
      </div>
      
      <div className="star-group star-medium-group">
        <div className="star-layer star-medium" style={{ boxShadow: shadowsMedium }}></div>
        <div className="star-layer star-medium" style={{ boxShadow: shadowsMedium, top: '2500px' }}></div>
      </div>
      
      <div className="star-group star-large-group">
        <div className="star-layer star-large" style={{ boxShadow: shadowsLarge }}></div>
        <div className="star-layer star-large" style={{ boxShadow: shadowsLarge, top: '2500px' }}></div>
      </div>
    </div>
  );
}
