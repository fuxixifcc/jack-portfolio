import { useEffect, useRef } from 'react';

interface Props {
  children: React.ReactNode;
  maxOffset?: number;
  maxTilt?: number;
  translateEase?: number;
  tiltEase?: number;
  className?: string;
}

export default function MouseFollowCard({
  children,
  maxOffset = 28,
  maxTilt = 0,
  translateEase = 0.055,
  tiltEase = 0.10,
  className = '',
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const tTarget = useRef({ x: 0, y: 0 });
  const tCurrent = useRef({ x: 0, y: 0 });

  const rTarget = useRef({ x: 0, y: 0 });
  const rCurrent = useRef({ x: 0, y: 0 });

  const raf = useRef<number>(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const ny = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      tTarget.current = { x: nx * maxOffset, y: ny * maxOffset };
      // rotateX: mouse up (ny<0) → negative = top toward viewer ("lifting head")
      // rotateY: mouse right (nx>0) → negative = right toward viewer ("turning head")
      rTarget.current = { x: ny * maxTilt, y: -nx * maxTilt };
    };
    window.addEventListener('mousemove', onMove);

    const tick = () => {
      // translation — slow float
      tCurrent.current.x += (tTarget.current.x - tCurrent.current.x) * translateEase;
      tCurrent.current.y += (tTarget.current.y - tCurrent.current.y) * translateEase;

      // tilt — faster, more responsive
      rCurrent.current.x += (rTarget.current.x - rCurrent.current.x) * tiltEase;
      rCurrent.current.y += (rTarget.current.y - rCurrent.current.y) * tiltEase;

      if (ref.current) {
        const tx = tCurrent.current.x.toFixed(2);
        const ty = tCurrent.current.y.toFixed(2);
        const rx = rCurrent.current.x.toFixed(3);
        const ry = rCurrent.current.y.toFixed(3);

        ref.current.style.transform = maxTilt > 0
          ? `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translate(${tx}px, ${ty}px)`
          : `translate(${tx}px, ${ty}px)`;
      }

      raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf.current);
    };
  }, [translateEase, tiltEase, maxOffset, maxTilt]);

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform' }}>
      {children}
    </div>
  );
}
