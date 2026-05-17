import './index.css';
import { ThemeProvider } from './context/ThemeContext';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';

export default function App() {
  return (
    <ThemeProvider>
      <div style={{ background: 'var(--bg)', overflowX: 'clip', transition: 'background 0.4s ease' }}>
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <ServicesSection />
      </div>
    </ThemeProvider>
  );
}
