import {motion, type HTMLMotionProps} from 'motion/react';
import type {ReactNode} from 'react';

export const EASE_SETTLE = [0.16, 1, 0.3, 1] as const;

interface RevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  distance?: number;
}

export function Reveal({
  children,
  delay = 0,
  distance = 18,
  className = '',
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{opacity: 0, y: distance}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.12}}
      transition={{duration: 0.45, delay, ease: EASE_SETTLE}}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface HoverCardProps extends HTMLMotionProps<'article'> {
  children: ReactNode;
  delay?: number;
}

export function HoverCard({children, delay = 0, className = '', ...rest}: HoverCardProps) {
  return (
    <motion.article
      initial={{opacity: 0, y: 18}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.12}}
      whileHover={{y: -4}}
      transition={{duration: 0.35, delay, ease: EASE_SETTLE}}
      className={className}
      {...rest}
    >
      {children}
    </motion.article>
  );
}
