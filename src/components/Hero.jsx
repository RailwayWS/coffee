import { useState, useRef, useCallback, Suspense, lazy } from 'react';
import OrderButton from './OrderButton';
import './Hero.css';

const Spline = lazy(() => import('@splinetool/react-spline'));

export default function Hero() {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = ((clientX / innerWidth) - 0.5) * 20;
    const y = ((clientY / innerHeight) - 0.5) * 20;
    setMousePos({ x, y });
  }, []);

  return (
    <section id="hero" className="hero" onMouseMove={handleMouseMove}>
      {/* 3D Spline Scene */}
      <div
        ref={containerRef}
        className="hero-3d-container"
        style={{
          transform: `translate(${mousePos.x}px, ${mousePos.y}px) scale(1.05)`,
        }}
      >
        <Suspense
          fallback={
            <div className="hero-3d-loading">
              <div className="loading-shimmer" />
            </div>
          }
        >
          <Spline scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode" />
        </Suspense>
      </div>

      {/* Overlay gradient */}
      <div className="hero-overlay" />

      {/* Falling coffee beans */}
      <div className="coffee-beans">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="coffee-bean" />
        ))}
      </div>

      {/* Rising steam */}
      <div className="steam-container">
        <div className="steam-line" />
        <div className="steam-line" />
        <div className="steam-line" />
      </div>

      {/* Hero text */}
      <div className="hero-content">
        <p className="hero-tagline">Artisan Coffee Experience</p>
        <h1 className="hero-title">
          Handcrafted.<br />
          Freshly <em>Roasted</em>.
        </h1>
        <p className="hero-description">
          Every cup tells a story — from single-origin beans to expert roasting,
          we craft moments worth savoring.
        </p>
        <div className="hero-cta-wrap">
          <OrderButton />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-mouse" />
      </div>
    </section>
  );
}
