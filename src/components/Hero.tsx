import { motion, type Variants } from 'framer-motion';
import styles from '../styles/Hero.module.css';

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.decorativeNumber}>01</div>
      
      <motion.div 
        className={styles.content}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p className={styles.topLine} variants={itemVariants}>
          PROMPT ENGINEER
        </motion.p>
        
        <motion.div className={styles.headingGroup} variants={itemVariants}>
          <h1 className={styles.firstName}>BHAWNA</h1>
          <h1 className={styles.lastName}>KUMARI</h1>
        </motion.div>
        
        <motion.hr className={styles.rule} variants={itemVariants} />
        
        <motion.p className={styles.bio} variants={itemVariants}>
          I'm a Prompt Engineer who loves turning ideas into intelligent systems. From crafting precise AI prompts to building automation scripts that do the heavy lifting — I create things that think, move, and matter.
        </motion.p>
        
        <motion.div className={styles.btnRow} variants={itemVariants}>
          <a href="#projects" className={styles.btnPrimary}>VIEW WORK</a>
          <a href="#contact" className={styles.btnSecondary}>SAY HELLO</a>
        </motion.div>
      </motion.div>
    </section>
  );
}
