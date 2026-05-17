import FadeIn from '../components/FadeIn';

const SKILLS = [
  {
    num: '01',
    name: 'Web Development',
    desc: 'Building responsive, modern web interfaces with attention to performance, clean code, and great user experience — from landing pages to full-stack projects.',
  },
  {
    num: '02',
    name: 'UI Design',
    desc: 'Crafting intuitive and visually appealing interfaces — from rough wireframes to polished high-fidelity mockups that feel good to use.',
  },
  {
    num: '03',
    name: 'Creative Coding',
    desc: 'Experimenting with generative art, interactive visuals, and everything that sits in the fascinating space between engineering and art.',
  },
  {
    num: '04',
    name: 'Product Thinking',
    desc: 'Translating ideas into structured problems — mapping user needs, identifying constraints, and building things that actually make sense.',
  },
  {
    num: '05',
    name: 'Always Learning',
    desc: 'Picking up new frameworks, tools, and disciplines with enthusiasm. Staying curious, staying uncomfortable, staying sharp.',
  },
];

export default function ServicesSection() {
  return (
    <section
      id="skills"
      className="rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]
        px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{ background: 'var(--services-bg)', transition: 'background 0.4s ease' }}
    >
      <h2
        className="font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
        style={{ color: 'var(--services-fg)', fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Skills
      </h2>

      <div className="max-w-5xl mx-auto">
        {SKILLS.map((s, i) => (
          <FadeIn key={s.num} delay={i * 0.1}>
            <div
              className="flex items-start gap-6 sm:gap-10 py-8 sm:py-10 md:py-12"
              style={{
                borderTop: i === 0 ? '1px solid var(--services-border)' : undefined,
                borderBottom: '1px solid var(--services-border)',
              }}
            >
              <span
                className="font-black leading-none flex-shrink-0"
                style={{ color: 'var(--services-fg)', fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {s.num}
              </span>
              <div className="flex flex-col gap-2 pt-2">
                <span
                  className="font-medium uppercase"
                  style={{ color: 'var(--services-fg)', fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {s.name}
                </span>
                <span
                  className="font-light leading-relaxed max-w-2xl"
                  style={{
                    color: 'var(--services-fg)',
                    opacity: 0.6,
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                  }}
                >
                  {s.desc}
                </span>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
