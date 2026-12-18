'use client';
import { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import { projectMedia } from '@/data/project-media';
import { ProjectArtwork } from './ProjectArtwork';
export function ProjectMedia({
  id,
  title,
  category,
}: {
  id: string;
  title: string;
  category?: string;
}) {
  const shots = projectMedia[id];
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const label = useId();
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);
  if (!shots) return <ProjectArtwork id={id} category={category} />;
  const shot = shots[index];
  function expand() {
    dialog.current?.showModal();
    setOpen(true);
  }
  function close() {
    dialog.current?.close();
    setOpen(false);
  }
  return (
    <div className="project-media">
      <button
        type="button"
        className="media-expand"
        onClick={expand}
        aria-label={'View ' + title + ' screenshot'}
      >
        <Image
          src={shots[0].src}
          width={1600}
          height={800}
          alt={shots[0].alt}
          sizes="(max-width: 760px) 92vw, 60vw"
        />
      </button>
      <dialog
        ref={dialog}
        className="screenshot-dialog"
        aria-labelledby={label}
        onClose={() => setOpen(false)}
        onClick={event => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="screenshot-dialog-head">
          <h2 id={label}>{title}</h2>
          <button type="button" onClick={close} aria-label="Close screenshot">
            Close
          </button>
        </div>
        {open && (
          <Image
            src={shot.src}
            width={1600}
            height={800}
            alt={shot.alt}
            sizes="96vw"
          />
        )}
        {shots.length > 1 && (
          <div className="screenshot-switch">
            {shots.map((item, i) => (
              <button
                key={item.src}
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </dialog>
    </div>
  );
}
