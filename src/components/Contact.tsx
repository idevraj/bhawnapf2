import { useState } from 'react';
import styles from '../styles/Contact.module.css';
import { AnimatePresence, motion } from 'framer-motion';

export default function Contact() {
  const [showToast, setShowToast] = useState(false);
  const email = "sinhabhawna71@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <section id="contact" className={styles.section}>
      <h2 className={styles.heading}>LET'S TALK</h2>
      <p className={styles.subtext}>
        Have something to build?<br />Let's make it happen.
      </p>

      <div className={styles.emailBlock} onClick={handleCopy}>
        <span className={styles.label}>REACH ME AT</span>
        <span className={styles.email}>{email}</span>
      </div>

      <AnimatePresence>
        {showToast && (
          <motion.div 
            className={styles.toast}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            Copied! ✓
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
