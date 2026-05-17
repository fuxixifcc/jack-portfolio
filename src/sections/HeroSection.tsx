import { Sun, Moon } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import ContactButton from '../components/ContactButton';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = ['About', 'Skills', 'Projects', 'Contact'];

function YuAvatar() {
  return (
    <div
      style={{
        width: '100%',
        aspectRatio: '1 / 1',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #18011F 0%, #B600A8 40%, #7621B0 70%, #BE4C00 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Kanit', sans-serif",
        fontWeight: 900,
        color: 'white',
        fontSize: 'clamp(3rem, 10vw, 8rem)',
        boxShadow: '0 0 80px rgba(182, 0, 168, 0.35), 0 0 160px rgba(119, 33, 176, 0.2)',
        letterSpacing: '-0.02em',
        userSelect: 'none',
      }}
    >
      Yu
    </div>
  );
}

export default function HeroSection() {
  const { theme, toggle } = useTheme();

  return (
    <section className="h-screen flex flex-col relative overflow-x-clip">
      {/* Navbar */}
      <FadeIn delay={0} y={-20} as="nav" className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8">
        <div className="flex gap-6 sm:gap-10 md:gap-16">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-medium uppercase tracking-wider transition-opacity duration-200 hover:opacity-50
                text-sm md:text-lg lg:text-[1.4rem]"
              style={{ color: 'var(--fg)' }}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggle}
          aria-label="Toggle theme"
          className="rounded-full p-2 sm:p-2.5 transition-all duration-200 hover:opacity-60 cursor-pointer"
          style={{ border: '1.5px solid var(--surface-border)', color: 'var(--fg)' }}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </FadeIn>

      {/* Hero Heading */}
      <FadeIn delay={0.15} y={40} className="overflow-hidden mt-6 sm:mt-4 md:-mt-5 px-4">
        <h1
          className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full
            text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]"
        >
          Hi, i&apos;m Yu
        </h1>
      </FadeIn>

      {/* Avatar */}
      <FadeIn
        delay={0.6}
        y={30}
        className="absolute left-1/2 -translate-x-1/2 z-10
          top-1/2 -translate-y-1/2
          sm:top-auto sm:translate-y-0 sm:bottom-0
          w-[220px] sm:w-[290px] md:w-[360px] lg:w-[430px]"
      >
        <Magnet padding={150} strength={3} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
          <YuAvatar />
        </Magnet>
      </FadeIn>

      {/* Bottom bar */}
      <div className="mt-auto flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 relative z-20">
        <FadeIn delay={0.35} y={20}>
          <p
            className="font-light uppercase tracking-wide leading-snug
              max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ color: 'var(--fg)', fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            a student curious about code, design & everything in between
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
