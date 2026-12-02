'use client';

import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../../lib/animations/gsap';

const getEntrance = () => {
  if (window.matchMedia('(max-width: 620px)').matches)
    return { y: 70, blur: 2, stagger: 0.06, duration: 0.65 };
  if (window.matchMedia('(max-width: 930px)').matches)
    return { y: 110, blur: 5, stagger: 0.07, duration: 0.7 };
  return { y: 160, blur: 7, stagger: 0.08, duration: 0.75 };
};

export default function SikuruGalleryGrid({ items }) {
  const gridRef = useRef(null);
  const hasRevealed = useRef(false);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      if (hasRevealed.current) return;

      const grid = gridRef.current;
      const { y, blur, stagger, duration } = getEntrance();
      gsap.fromTo(
        grid.querySelectorAll('.sikuru-gallery-item'),
        { y, opacity: 0, filter: `blur(${blur}px)` },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          clearProps: 'transform,opacity,filter',
          ease: 'power3.out',
          duration,
          stagger,
          scrollTrigger: { trigger: grid, start: 'top 82%', once: true },
          onComplete: () => {
            hasRevealed.current = true;
          },
        }
      );
    });

    return () => media.revert();
  }, []);

  return (
    <div
      ref={gridRef}
      className="sikuru-gallery"
      role="list"
      aria-label="Life at Sikuru photo gallery"
    >
      {items.map(({ area, src, alt, width, height }) => (
        <figure key={area} className="sikuru-gallery-item" data-area={area} role="listitem">
          <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
        </figure>
      ))}
    </div>
  );
}
