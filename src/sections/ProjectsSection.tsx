import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import { useTheme } from '../context/ThemeContext';

const CF = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2F';
const U = 'user_38xzZboKViGWJOttwIXH07lWA1P%2F';

const PROJECTS = [
  {
    num: '01',
    category: 'Personal',
    name: 'This Portfolio',
    col1: [
      `${CF}${U}hf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85`,
      `${CF}${U}hf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85`,
    ],
    col2: `${CF}${U}hf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85`,
  },
  {
    num: '02',
    category: 'Coming Soon',
    name: 'Project Alpha',
    col1: [
      `${CF}${U}hf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85`,
      `${CF}${U}hf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85`,
    ],
    col2: `${CF}${U}hf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85`,
  },
  {
    num: '03',
    category: 'Coming Soon',
    name: 'Project Beta',
    col1: [
      `${CF}${U}hf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85`,
      `${CF}${U}hf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85`,
    ],
    col2: `${CF}${U}hf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85`,
  },
];

const TOTAL = PROJECTS.length;

interface ProjectCardProps {
  project: (typeof PROJECTS)[0];
  index: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

function ProjectCard({ project, index, containerRef }: ProjectCardProps) {
  const { theme } = useTheme();
  const targetScale = 1 - (TOTAL - 1 - index) * 0.03;
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const stickyTop = 96 + index * 28;
  const borderRadius = 'clamp(24px, 5vw, 60px)';

  const cardBg = theme === 'dark' ? '#0c0c0c' : '#f5f5f0';
  const cardBorder = theme === 'dark' ? '#d7e2ea' : '#1a1a1a';
  const textColor = theme === 'dark' ? '#d7e2ea' : '#1a1a1a';
  const mutedColor = theme === 'dark' ? 'rgba(215,226,234,0.45)' : 'rgba(26,26,26,0.45)';

  return (
    <motion.div
      style={{
        scale,
        position: 'sticky',
        top: stickyTop,
        willChange: 'transform',
        borderRadius,
        background: cardBg,
        border: `2px solid ${cardBorder}`,
        transition: 'background 0.4s ease, border-color 0.4s ease',
      }}
      className="p-4 sm:p-6 md:p-8"
    >
      {/* Top row */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4 sm:gap-6">
          <span className="font-black leading-none" style={{ color: textColor, fontSize: 'clamp(3rem, 10vw, 140px)' }}>
            {project.num}
          </span>
          <div className="flex flex-col">
            <span className="uppercase tracking-widest text-xs sm:text-sm font-medium" style={{ color: mutedColor }}>
              {project.category}
            </span>
            <span className="font-medium uppercase" style={{ color: textColor, fontSize: 'clamp(1rem, 2.2vw, 2rem)' }}>
              {project.name}
            </span>
          </div>
        </div>
        <LiveProjectButton theme={theme} />
      </div>

      {/* Image grid */}
      <div className="flex gap-3 sm:gap-4">
        <div className="flex flex-col gap-3 sm:gap-4" style={{ width: '40%' }}>
          <img
            src={project.col1[0]}
            alt=""
            loading="lazy"
            className="w-full object-cover"
            style={{ borderRadius, height: 'clamp(130px, 16vw, 230px)' }}
          />
          <img
            src={project.col1[1]}
            alt=""
            loading="lazy"
            className="w-full object-cover"
            style={{ borderRadius, height: 'clamp(160px, 22vw, 340px)' }}
          />
        </div>
        <div style={{ width: '60%' }}>
          <img
            src={project.col2}
            alt=""
            loading="lazy"
            className="w-full object-cover h-full"
            style={{ borderRadius }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionBg = theme === 'dark' ? '#0c0c0c' : '#f5f5f0';

  return (
    <section
      id="projects"
      ref={containerRef}
      className="rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]
        -mt-10 sm:-mt-12 md:-mt-14 z-10 relative
        px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-32"
      style={{ background: sectionBg, transition: 'background 0.4s ease' }}
    >
      <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28">
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div className="flex flex-col">
        {PROJECTS.map((project, i) => (
          <div key={project.num} style={{ height: '85vh' }}>
            <ProjectCard project={project} index={i} containerRef={containerRef} />
          </div>
        ))}
      </div>
    </section>
  );
}
