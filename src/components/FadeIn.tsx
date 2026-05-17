import { motion } from 'framer-motion';
import { useMemo } from 'react';
import type { ComponentType } from 'react';

type Tag = keyof React.JSX.IntrinsicElements;

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: Tag;
  className?: string;
  style?: React.CSSProperties;
}

export default function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className,
  style,
}: FadeInProps) {
  const MotionEl = useMemo(
    () => motion.create(as as string) as ComponentType<any>,
    [as]
  );

  return (
    <MotionEl
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      className={className}
      style={style}
    >
      {children}
    </MotionEl>
  );
}
