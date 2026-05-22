import { useState } from 'react';
import styles from '../styles/Projects.module.css';

interface Project {
  id: string;
  tag: string;
  no: string;
  title: string;
  desc: string;
  url: string;
  tech: string[];
}

const projects: Project[] = [
  {
    id: 'letthinkit',
    tag: 'COMPANY',
    no: '01',
    title: 'LetThinkIt',
    desc: "My company's portfolio — where ideas get a home.",
    url: 'https://letsthinkit.vercel.app',
    tech: ['React', 'Next.js', 'Framer Motion', 'Tailwind']
  },
  {
    id: 'lifefolio',
    tag: 'AI APP',
    no: '02',
    title: 'Lifefolio',
    desc: "Habit tracker, goal manager & AI-powered journal.",
    url: 'https://lifefolio.vercel.app',
    tech: ['React Native', 'OpenAI', 'Supabase']
  },
  {
    id: 'fsync',
    tag: 'REAL-TIME',
    no: '03',
    title: 'FSync',
    desc: "Instant file sharing via 4-digit PIN. Zero friction.",
    url: 'https://fsync.vercel.app',
    tech: ['WebRTC', 'Sockets', 'Node.js']
  },
  {
    id: 'drishti',
    tag: 'NGO',
    no: '04',
    title: 'Drishti Insights',
    desc: "Digital home for a cause that sees differently.",
    url: 'https://drishtitheinsights.vercel.app',
    tech: ['React', 'Vite', 'CSS Modules']
  },
  {
    id: 'favouritedesk',
    tag: 'CREATIVE',
    no: '05',
    title: 'Favourite Desk',
    desc: "A beautiful Shayri space where words breathe.",
    url: 'https://favouritedesk.vercel.app',
    tech: ['Next.js', 'MDX', 'Vercel']
  }
];

function ProjectCard({ project }: { project: Project }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div 
      className={`${styles.cardContainer} ${flipped ? styles.flipped : ''}`} 
      onClick={() => setFlipped(!flipped)}
    >
      <div className={styles.cardInner}>
        {/* Front */}
        <div className={styles.cardFront}>
          <div className={styles.cardHeader}>
            <span className={styles.tag}>{project.tag}</span>
            <span className={styles.number}>{project.no}</span>
          </div>
          
          <h3 className={styles.title}>{project.title}</h3>
          <hr className={styles.rule} />
          <p className={styles.desc}>{project.desc}</p>
          
          <div className={styles.cardFooter}>
            <span className={styles.visitText}>VISIT →</span>
          </div>
        </div>
        
        {/* Back */}
        <div className={styles.cardBack}>
          <h4 className={styles.backTitle}>Tech Stack</h4>
          <ul className={styles.techList}>
            {project.tech.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
          <a 
            href={project.url} 
            target="_blank" 
            rel="noreferrer"
            className={styles.backLink}
            onClick={(e) => e.stopPropagation()}
          >
            OPEN LIVE SITE
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.grid}>
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}
