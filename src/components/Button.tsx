'use client';

import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
}

export default function Button({ children, href, onClick, variant = 'primary' }: ButtonProps) {
  const baseStyles = 'px-8 py-3 rounded-lg font-semibold transition-all duration-300';
  const variants = {
    primary: 'bg-primary text-dark hover:bg-opacity-90',
    secondary: 'border-2 border-primary text-primary hover:bg-primary hover:text-dark',
  };

  const content = (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]}`}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );

  if (href) {
    return <a href={href}>{content}</a>;
  }

  return content;
}
