import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SceneShell } from './components/SceneShell';
import { sceneCopy } from './data/scenes';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);
  const ambienceRef = useRef<AudioBufferSourceNode | null>(null);

  function getAudioContext() {
    const AudioContextClass = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioRef.current) audioRef.current = new AudioContextClass();
    if (audioRef.current.state === 'suspended') void audioRef.current.resume();
    return audioRef.current;
  }

  function playCrunch() {
    const audio = getAudioContext();
    if (!audio) return;
    const duration = 0.18;
    const buffer = audio.createBuffer(1, Math.floor(audio.sampleRate * duration), audio.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < channel.length; i += 1) channel[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / channel.length, 2.2);
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    source.buffer = buffer; filter.type = 'highpass'; filter.frequency.value = 900; gain.gain.value = 0.045;
    source.connect(filter); filter.connect(gain); gain.connect(audio.destination); source.start();
  }

  function toggleSound() {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (!next) { ambienceRef.current?.stop(); ambienceRef.current = null; return; }
    const audio = getAudioContext();
    if (!audio) return;
    const buffer = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < channel.length; i += 1) channel[i] = (Math.random() * 2 - 1) * 0.22;
    const source = audio.createBufferSource(); const filter = audio.createBiquadFilter(); const gain = audio.createGain();
    source.buffer = buffer; source.loop = true; filter.type = 'lowpass'; filter.frequency.value = 520; gain.gain.value = 0.012;
    source.connect(filter); filter.connect(gain); gain.connect(audio.destination); source.start(); ambienceRef.current = source;
  }

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (soundEnabled && (event.target as HTMLElement).closest('.build-button')) playCrunch();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [soundEnabled]);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useLayoutEffect(() => {
    if (reducedMotion) return undefined;

    const context = gsap.context(() => {
      gsap.fromTo('.intro .eyebrow', { y: 18, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', delay: 0.15,
      });
      gsap.fromTo('.intro h1', { y: 55, scale: 0.96, autoAlpha: 0 }, {
        y: 0, scale: 1, autoAlpha: 1, duration: 1.25, ease: 'power4.out', delay: 0.25,
      });
      gsap.fromTo('.intro-copy, .scroll-cue', { y: 14, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.15, delay: 0.7,
      });

      gsap.utils.toArray<HTMLElement>('.scene').forEach((scene) => {
        const copy = scene.querySelector('.scene-content');
        const visual = scene.querySelector('.scene-visual');
        gsap.fromTo(copy, { y: 48, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.95, ease: 'power3.out',
          scrollTrigger: { trigger: scene, start: 'top 72%', toggleActions: 'play none none reverse' },
        });
        gsap.fromTo(visual, { y: 35, scale: 0.88, rotate: -5, autoAlpha: 0 }, {
          y: 0, scale: 1, rotate: 0, autoAlpha: 1, duration: 1.15, ease: 'power3.out',
          scrollTrigger: { trigger: scene, start: 'top 68%', toggleActions: 'play none none reverse' },
        });
        const image = scene.querySelector<HTMLElement>('.scene-photo');
        if (image) {
          gsap.to(image, {
            scale: 1.12,
            yPercent: -3,
            ease: 'none',
            scrollTrigger: {
              trigger: scene,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          });
        }
      });

      const progress = document.querySelector<HTMLElement>('.reading-progress');
      if (progress) {
        ScrollTrigger.create({
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => gsap.set(progress, { scaleX: self.progress }),
        });
      }
    });

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <main>
      <div className="reading-progress" aria-hidden="true" />
      <header className="topbar">
        <a className="wordmark" href="#intro" aria-label="PANIPURI home">PANI<span>PURI.</span></a>
        <div className="topbar-actions">
          <div className="topbar-meta">AN IMMERSIVE FOOD STORY <span>© 2026</span></div>
          <button className="sound-toggle" type="button" aria-pressed={soundEnabled} onClick={toggleSound} title="Toggle gentle frying ambience and bite sound">
            <span aria-hidden="true">{soundEnabled ? '♫' : '♪'}</span>{soundEnabled ? 'SOUND ON' : 'SOUND OFF'}
          </button>
        </div>
      </header>

      <section id="intro" className="intro" aria-labelledby="hero-title">
        <div className="intro-grain" aria-hidden="true" />
        <p className="eyebrow">A LITTLE CRUNCH. A LOT OF HAPPINESS.</p>
        <h1 id="hero-title">PANI<br /><em>PURI.</em></h1>
        <p className="intro-copy">THE ART OF ONE BITE</p>
        <a className="hero-cta" href="#origin">EXPLORE THE STORY <span>↗</span></a>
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
