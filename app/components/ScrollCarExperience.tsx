'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion';

const FRAME_COUNT = 32;
const framePath = (index: number) => `/sequence/frame_${String(index + 1).padStart(3, '0')}.webp`;

function StoryBeat({ progress, start, end, children, align = 'left' }: {
  progress: MotionValue<number>;
  start: number;
  end: number;
  children: React.ReactNode;
  align?: 'left' | 'right' | 'center';
}) {
  const opacity = useTransform(progress, [Math.max(0, start - 0.08), start, end, Math.min(1, end + 0.08)], [0, 1, 1, 0]);
  const y = useTransform(progress, [Math.max(0, start - 0.08), start, end, Math.min(1, end + 0.08)], [24, 0, 0, -18]);
  return <motion.div style={{ opacity, y }} className={`story-beat story-${align}`}>{children}</motion.div>;
}

export default function ScrollCarExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [loadCount, setLoadCount] = useState(0);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrame = useRef(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const progress = scrollYProgress;
  const frameMotion = useTransform(progress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    let cancelled = false;
    const images = Array.from({ length: FRAME_COUNT }, (_, i) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = framePath(i);
      img.onload = () => { if (!cancelled) setLoadCount((v) => v + 1); };
      img.onerror = () => { if (!cancelled) setLoadCount((v) => v + 1); };
      return img;
    });
    imagesRef.current = images;
    Promise.all(images.map((img) => img.decode().catch(() => undefined))).then(() => {
      if (!cancelled) setLoaded(true);
    });
    return () => { cancelled = true; };
  }, []);

  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    const image = imagesRef.current[index];
    if (!canvas || !image || !image.complete || !image.naturalWidth) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.fillStyle = '#090a0d';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const scale = Math.min(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
    const w = image.naturalWidth * scale;
    const h = image.naturalHeight * scale;
    ctx.drawImage(image, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
  };

  useEffect(() => {
    if (!loaded) return;
    drawFrame(currentFrame.current);
    const onResize = () => drawFrame(currentFrame.current);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [loaded]);

  useMotionValueEvent(frameMotion, 'change', (latest) => {
    const next = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(latest)));
    if (next !== currentFrame.current) {
      currentFrame.current = next;
      if (loaded) drawFrame(next);
    }
  });

  return (
    <section ref={sectionRef} className="scroll-stage" aria-label="A cinematic look at our corporate transport vehicle">
      <div className="scroll-sticky">
        <canvas ref={canvasRef} className="car-canvas" aria-label="Scroll-controlled vehicle showcase" />
        <div className="stage-vignette" />
        {!loaded && <div className="loading-screen"><span className="loader" /><p>Preparing the fleet experience</p><small>{Math.min(loadCount, FRAME_COUNT)} / {FRAME_COUNT} frames</small></div>}
        {loaded && <>
          <div className="stage-kicker"><span className="live-dot" /> PUNE · CORPORATE MOBILITY</div>
          <StoryBeat progress={progress} start={0.015} end={0.19} align="center">
            <p className="eyebrow">A better way to move business</p>
            <h1>Every commute.<br /><em>Considered.</em></h1>
            <p className="beat-copy">Dedicated employee transportation, built around the way your teams work.</p>
            <span className="scroll-cue">SCROLL TO EXPLORE <span>↓</span></span>
          </StoryBeat>
          <StoryBeat progress={progress} start={0.24} end={0.39} align="left">
            <p className="eyebrow">01 / Arrive with confidence</p>
            <h2>Professional rides.<br /><em>Predictable days.</em></h2>
            <p className="beat-copy">A dedicated vehicle and a professional driver for your employee commute requirements.</p>
          </StoryBeat>
          <StoryBeat progress={progress} start={0.43} end={0.56} align="right">
            <p className="eyebrow">02 / Comfort is part of the journey</p>
            <h2>Thoughtful space<br /><em>for every shift.</em></h2>
            <p className="beat-copy">A clean, comfortable cabin for the people who keep your business moving.</p>
          </StoryBeat>
          <StoryBeat progress={progress} start={0.61} end={0.77} align="left">
            <p className="eyebrow">03 / Efficient by design</p>
            <h2>Smart CNG mobility.<br /><em>Clear operations.</em></h2>
            <p className="beat-copy">A practical fleet approach with planned maintenance and transparent trip terms.</p>
          </StoryBeat>
          <StoryBeat progress={progress} start={0.83} end={0.985} align="center">
            <p className="eyebrow">Your people. In motion.</p>
            <h2>Move your team<br /><em>with confidence.</em></h2>
            <a className="hero-cta" href="#contact">Discuss your transport needs <span>↗</span></a>
          </StoryBeat>
        </>}
        <div className="stage-progress"><motion.span style={{ scaleX: progress, transformOrigin: 'left' }} /></div>
      </div>
    </section>
  );
}
