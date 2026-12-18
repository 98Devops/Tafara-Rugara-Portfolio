'use client';

import { useRef, type PointerEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const scenes = [
  {
    steps: ['Capture', 'Understand', 'Validate', 'Connect'],
    image: '/images/work/munda.jpg',
    href: '/projects#munda',
    linkLabel: 'See the Munda project',
  },
  {
    steps: ['Discover', 'Build', 'Validate', 'Ship'],
    image: '/images/work/trevis.jpg',
    href: '/projects#trevis-property-management',
    linkLabel: 'See the Trevis project',
  },
  {
    steps: ['Commit', 'Build', 'Test', 'Deploy'],
    image: '/images/work/litho.jpg',
    href: '/projects#aws-cloud-resume',
    linkLabel: 'See the cloud projects',
  },
];

/* The resting styles are the final state. The step animation is CSS only: it runs
   once when the list mounts, so a tab click replays it through the key below.
   The three screenshots sit as a deck; the active one is on top and the deck
   leans a few degrees towards a mouse pointer. */
export function HeroExperience({ active = 0 }: { active?: number }) {
  const scene = scenes[active];
  const deck = useRef<HTMLDivElement>(null);

  function lean(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    deck.current?.style.setProperty('--lean-x', (x * 6).toFixed(2) + 'deg');
    deck.current?.style.setProperty('--lean-y', (y * -5).toFixed(2) + 'deg');
  }
  function settle() {
    deck.current?.style.removeProperty('--lean-x');
    deck.current?.style.removeProperty('--lean-y');
  }

  return (
    <div className="build-scene" onPointerMove={lean} onPointerLeave={settle}>
      <ol key={active} className="build-sequence">
        {scene.steps.map((step, index) => (
          <li
            key={step}
            aria-current={index === scene.steps.length - 1 ? 'step' : undefined}
          >
            {step}
          </li>
        ))}
      </ol>
      <Link
        href={scene.href}
        className="build-scene-link"
        aria-label={scene.linkLabel}
      >
        <div ref={deck} className="build-deck">
          {scenes.map((item, index) => (
            <div
              key={item.image}
              className="build-card"
              data-depth={(index - active + scenes.length) % scenes.length}
            >
              <Image
                src={item.image}
                alt=""
                width={1600}
                height={800}
                sizes="(max-width: 760px) 92vw, 520px"
                priority={index === 0}
              />
            </div>
          ))}
        </div>
      </Link>
    </div>
  );
}
