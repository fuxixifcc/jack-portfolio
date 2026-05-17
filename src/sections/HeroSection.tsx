import { useEffect, useRef } from 'react';
import MouseFollowCard from '../components/MouseFollowCard';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4';

const NAV_LINKS = ['Home', 'Studio', 'About', 'Journal', 'Reach Us'];

const BG_OFFSET = 5;
const EASE = 0.06;

export default function HeroSection() {
  const bgRef = useRef<HTMLVideoElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef<number>(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const ny = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      // background moves opposite to card for parallax depth
      target.current = { x: -nx * BG_OFFSET, y: -ny * BG_OFFSET };
    };
    window.addEventListener('mousemove', onMove);

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * EASE;
      current.current.y += (target.current.y - current.current.y) * EASE;
      if (bgRef.current) {
        bgRef.current.style.transform =
          `translate(${current.current.x.toFixed(2)}px, ${current.current.y.toFixed(2)}px) scale(1.06)`;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <section
      className="relative h-screen w-full overflow-hidden flex flex-col"
      style={{ background: 'hsl(201 100% 13%)' }}
    >
      {/* Video background — counter-moves against card for parallax depth */}
      <video
        ref={bgRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ willChange: 'transform', transformOrigin: 'center center' }}
        src={VIDEO_URL}
      />

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
        <span
          className="text-3xl tracking-tight text-white"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Velorah<sup className="text-xs">®</sup>
        </span>

        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a
                href="#"
                className="text-sm transition-colors duration-200"
                style={{
                  color: link === 'Home'
                    ? 'hsl(var(--foreground))'
                    : 'hsl(var(--muted-foreground))',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = 'hsl(var(--foreground))')
                }
                onMouseLeave={(e) => {
                  if (link !== 'Home')
                    e.currentTarget.style.color = 'hsl(var(--muted-foreground))';
                }}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <button className="liquid-glass rounded-full px-6 py-2.5 text-sm text-white transition-transform duration-200 cursor-pointer hover:scale-[1.03]">
          Begin Journey
        </button>
      </nav>

      {/* Large parallax glass panel — fills most of viewport, drifts + tilts with mouse */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <MouseFollowCard maxOffset={7} maxTilt={3.5}>
          <div
            className="liquid-glass rounded-2xl px-8 py-10 sm:px-12 sm:py-14 md:px-16 md:py-16"
            style={{
              background: 'rgba(0,0,0,0.42)',
              width: 'clamp(300px, 88vw, 1100px)',
            }}
          >
            <p
              className="uppercase tracking-[0.18em] mb-4 select-none"
              style={{
                color: 'rgba(255,255,255,0.4)',
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.6rem, 1vw, 0.75rem)',
              }}
            >
              About Us
            </p>
            <p
              className="leading-[1.08] text-white select-none"
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: 'clamp(2.4rem, 6.2vw, 7rem)',
              }}
            >
              A student curious about{' '}
              <em className="italic">code</em>,{' '}
              <em className="italic">design</em>{' '}
              &amp; everything{' '}
              <em className="italic">in between.</em>
            </p>
          </div>
        </MouseFollowCard>
      </div>
    </section>
  );
}
