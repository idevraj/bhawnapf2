import styles from '../styles/Skills.module.css';

const row1 = ['Prompt Engineering', 'Python', 'JavaScript', 'TypeScript', 'Supabase', 'Git'];
const row2 = ['REST APIs', 'AI Integration', 'Automation', 'Vercel', 'React', 'Open AI'];

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.marqueeContainer}>
        <div className={styles.marqueeTrackLeft}>
          {[...row1, ...row1, ...row1].map((skill, i) => (
            <span key={i} className={styles.skillItem}>
              {skill} <span className={styles.star}>✦</span>
            </span>
          ))}
        </div>
      </div>
      
      <div className={styles.marqueeContainer}>
        <div className={styles.marqueeTrackRight}>
          {[...row2, ...row2, ...row2].map((skill, i) => (
            <span key={i} className={styles.skillItem}>
              {skill} <span className={styles.star}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
