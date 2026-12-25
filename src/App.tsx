import { useEffect, useState } from 'react';
import { SceneShell } from './components/SceneShell';
import { sceneCopy } from './data/scenes';

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="#intro" aria-label="PANIPURI home">PANI<span>PURI.</span></a>
        <div className="topbar-meta">AN IMMERSIVE FOOD STORY <span>© 2026</span></div>
      </header>

      <section id="intro" className="intro">
        <div className="intro-grain" aria-hidden="true" />
        <p className="eyebrow">A LITTLE CRUNCH. A LOT OF HAPPINESS.</p>
        <h1>PANI<br /><em>PURI.</em></h1>
        <p className="intro-copy">THE ART OF ONE BITE</p>
        <a className="scroll-cue" href="#story">SCROLL TO EXPERIENCE <span>↓</span></a>
      </section>

      <section id="story" className="story" aria-label="The panipuri story">
        {sceneCopy.map((scene, index) => (
          <SceneShell key={scene.id} scene={scene} index={index} reducedMotion={reducedMotion} />
        ))}
      </section>

      <footer className="footer">
        <p className="eyebrow">END OF EXPERIENCE</p>
        <h2>ONE BITE.<br /><em>NO SHARING.</em></h2>
        <p className="footer-note">An experimental digital food story.</p>
        <a href="#intro" className="back-top">BACK TO THE BEGINNING ↑</a>
      </footer>
    </main>
  );
}
