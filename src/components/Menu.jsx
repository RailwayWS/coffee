import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Menu.css';

import espressoImg from '../assets/images/espresso.png';
import cappuccinoImg from '../assets/images/cappuccino.png';
import pourOverImg from '../assets/images/pour-over.png';
import coldBrewImg from '../assets/images/cold-brew.png';
import heroCoffeeImg from '../assets/images/hero-coffee.png';
import pastryImg from '../assets/images/pastry.png';

const categories = ['All', 'Espresso', 'Brewed', 'Specialty', 'Pastries'];

const menuItems = [
  {
    id: 1, name: 'Classic Espresso', category: 'Espresso',
    description: 'Rich, bold, and perfectly extracted. A timeless shot of pure intensity.',
    price: '$3.50', image: espressoImg,
  },
  {
    id: 2, name: 'Caramel Cappuccino', category: 'Espresso',
    description: 'Velvety steamed milk meets espresso, crowned with a caramel drizzle.',
    price: '$5.25', image: cappuccinoImg,
  },
  {
    id: 3, name: 'Pour Over', category: 'Brewed',
    description: 'Patience in a cup. Hand-poured for unmatched clarity and flavor.',
    price: '$4.75', image: pourOverImg,
  },
  {
    id: 4, name: 'Cold Brew', category: 'Specialty',
    description: 'Steeped for 20 hours. Smooth, bold, and refreshingly cool.',
    price: '$5.50', image: coldBrewImg,
  },
  {
    id: 5, name: 'Signature Latte', category: 'Specialty',
    description: 'Our house blend with oat milk and a hint of vanilla bean.',
    price: '$5.75', image: heroCoffeeImg,
  },
  {
    id: 6, name: 'Artisan Pastries', category: 'Pastries',
    description: 'Freshly baked croissants, danishes, and seasonal treats.',
    price: '$4.00', image: pastryImg,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  }),
};

export default function Menu() {
  const [active, setActive] = useState('All');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const filtered = active === 'All'
    ? menuItems
    : menuItems.filter((item) => item.category === active);

  return (
    <section id="menu" className="menu-section" ref={ref}>
      <div className="section-container">
        <div className="section-header">
          <h2>Our Menu</h2>
          <p className="section-subtitle">
            Crafted with care, served with love
          </p>
        </div>

        {/* Category tabs */}
        <div className="menu-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`menu-tab ${active === cat ? 'active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="menu-grid">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              className="menu-card"
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              custom={i}
              layout
            >
              <div className="menu-card-image">
                <img src={item.image} alt={item.name} loading="lazy" />
                <span className="menu-card-price">{item.price}</span>
              </div>
              <div className="menu-card-body">
                <span className="menu-card-category">{item.category}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
