import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  target,
  rel,
  type = 'button',
  disabled = false,
  strength = 0.22,
  ariaLabel,
}) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    setPosition({ x: offsetX * strength, y: offsetY * strength });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const commonProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    animate: { x: position.x, y: position.y },
    transition: { type: 'spring', stiffness: 260, damping: 18, mass: 0.4 },
    className: `btn-sheen inline-flex items-center justify-center ${className}`,
    'aria-label': ariaLabel,
  };

  if (href) {
    return (
      <motion.a {...commonProps} href={href} target={target} rel={rel} onClick={onClick}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button {...commonProps} type={type} onClick={onClick} disabled={disabled}>
      {children}
    </motion.button>
  );
}
