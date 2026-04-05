import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './ScrollTransition.css';

export default function ScrollTransition() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.05, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 1], [60, -30]);

  return (
    <section className="scroll-transition" ref={ref}>
      <motion.div
        className="scroll-transition-inner"
        style={{ scale, opacity, y }}
      >
        <div className="scroll-transition-content">
          <motion.span className="scroll-transition-tag">Our Craft</motion.span>
          <h2>Step Up to the Counter</h2>
          <p>
            From sourcing the finest single-origin beans to perfecting every pour,
            we obsess over the details so you can savor the difference.
          </p>
          <div className="scroll-stats">
            <div className="scroll-stat">
              <span className="scroll-stat-number">12+</span>
              <span className="scroll-stat-label">Origins</span>
            </div>
            <div className="scroll-stat-divider" />
            <div className="scroll-stat">
              <span className="scroll-stat-number">3</span>
              <span className="scroll-stat-label">Roast Profiles</span>
            </div>
            <div className="scroll-stat-divider" />
            <div className="scroll-stat">
              <span className="scroll-stat-number">∞</span>
              <span className="scroll-stat-label">Passion</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
