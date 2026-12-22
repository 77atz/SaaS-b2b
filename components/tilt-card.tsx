'use client';

import { useRef, type PointerEvent, type ReactNode } from 'react';

type TiltCardProps = {
  children: ReactNode;
  className?: string;
};

export function TiltCard({ children, className = '' }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const element = ref.current;

    if (
      !element ||
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const relativeX = x / rect.width;
    const relativeY = y / rect.height;

    element.style.setProperty('--mouse-x', `${x}px`);
    element.style.setProperty('--mouse-y', `${y}px`);
    element.style.transform = `perspective(900px) rotateX(${(0.5 - relativeY) * 6}deg) rotateY(${(relativeX - 0.5) * 6}deg) translateY(-4px)`;
  }

  function handlePointerLeave() {
    if (ref.current) {
      ref.current.style.transform = '';
    }
  }

  return (
    <div
      ref={ref}
      className={`tilt-card glass-card ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </div>
  );
}
