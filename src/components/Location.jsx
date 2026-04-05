import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Location.css';

export default function Location() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="location" className="location-section" ref={ref}>
      <div className="section-container">
        <div className="section-header">
          <h2>Find Us</h2>
          <p className="section-subtitle">
            Visit our cozy corner — we'd love to see you
          </p>
        </div>

        <div className="location-grid">
          {/* Info */}
          <motion.div
            className="location-info"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="location-card">
              <div className="location-item">
                <div className="location-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <h3>Address</h3>
                  <p>42 Bean Street, Roastery District<br />Portland, OR 97201</p>
                </div>
              </div>

              <div className="location-item">
                <div className="location-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <h3>Hours</h3>
                  <p>Mon – Fri: 6:30 AM – 7:00 PM<br />
                  Sat – Sun: 7:30 AM – 6:00 PM</p>
                </div>
              </div>

              <div className="location-item">
                <div className="location-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <h3>Contact</h3>
                  <p>(503) 555-BREW<br />hello@brewandco.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            className="location-map"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          >
            <iframe
              title="Brew & Co. Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2795.3412345!2d-122.6817!3d45.5152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDXCsDMwJzU0LjciTiAxMjLCsDQwJzU0LjEiVw!5e0!3m2!1sen!2sus!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
