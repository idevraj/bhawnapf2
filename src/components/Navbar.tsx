import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from '../styles/Navbar.module.css';

const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const LogoSVG = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="20" r="18" fill="url(#bgGradient)" opacity="0.1"/>
    <circle cx="20" cy="20" r="19" stroke="url(#bgGradient)" strokeWidth="1" opacity="0.3"/>
    
    {/* The B */}
    <path 
      d="M14 10V30H19C22.3137 30 25 27.3137 25 24C25 20.6863 22.3137 18 19 18H14M14 18H19C21.7614 18 24 15.7614 24 13C24 10.2386 21.7614 10 19 10H14Z" 
      stroke="white" 
      strokeWidth="2" 
      strokeLinejoin="round"
    />
    
    {/* The K overlapping */}
    <path 
      d="M28 10L19 20L28 30" 
      stroke="#ff2d78" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      style={{ filter: 'drop-shadow(0px 0px 6px rgba(255, 45, 120, 0.8))' }}
    />

    <defs>
      <linearGradient id="bgGradient" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ff2d78" />
        <stop offset="1" stopColor="#bf5fff" />
      </linearGradient>
    </defs>
  </svg>
);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.logoWrap}>
          <LogoSVG />
        </div>
        <button 
          className={styles.menuBtn} 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span className={styles.dots}>●●●</span>
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.overlay}
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <button 
              className={styles.closeBtn}
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>
            <ul className={styles.overlayLinks}>
              {navLinks.map((link, i) => (
                <motion.li 
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <a 
                    href={link.href} 
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
