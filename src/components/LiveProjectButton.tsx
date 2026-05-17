interface LiveProjectButtonProps {
  theme?: 'dark' | 'light';
}

export default function LiveProjectButton({ theme = 'dark' }: LiveProjectButtonProps) {
  const color = theme === 'dark' ? '#D7E2EA' : '#1A1A1A';
  return (
    <button
      className="rounded-full border-2 font-medium uppercase tracking-widest
        px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base
        transition-colors duration-200 cursor-pointer"
      style={{
        borderColor: color,
        color,
        background: 'transparent',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = `${color}18`)}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
    >
      Live Project
    </button>
  );
}
