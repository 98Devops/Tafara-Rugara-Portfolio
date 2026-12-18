'use client';

import { useState } from 'react';
import { HeroExperience } from './HeroExperience';
import { WorkShowcase } from './WorkShowcase';
import { documents, availability } from '@/data/site';
import Link from 'next/link';
import { portfolioData, testimonial } from '@/data/portfolio';

const disciplines = [
  {
    name: 'Automation',
    tools: 'n8n, GoHighLevel, APIs',
    detail:
      'Connect the tools. Validate the data. Give every failure a recovery path.',
  },
  {
    name: 'Applications',
    tools: 'React, TypeScript, Supabase',
    detail:
      'Turn real operational problems into clear interfaces and dependable business logic.',
  },
  {
    name: 'Cloud',
    tools: 'AWS, Docker, GitHub Actions',
    detail:
      'Make deployment repeatable, infrastructure understandable and recovery practical.',
  },
];

const process = [
  {
    title: 'Understand the real problem.',
    text: 'Map the people, the data and the workarounds. Find where time disappears and where errors enter before choosing a tool.',
  },
  {
    title: 'Build the complete system.',
    text: 'Connect the interface, business logic, integrations and infrastructure. Make the important decisions explicit and the daily work simpler.',
  },
  {
    title: 'Test the uncomfortable cases.',
    text: 'Duplicate events. Partial payments. An API that stops responding. Build validation, recovery paths and useful logs around the ways a system can fail.',
  },
  {
    title: 'Ship it. Keep it dependable.',
    text: 'Deploy, document and observe. Leave behind something that can be understood, maintained and improved after the first release.',
  },
];

export function CinematicHome() {
  const [active, setActive] = useState(0);
  const [step, setStep] = useState(0);
  const { personal } = portfolioData;

  return (
    <main id="main-content" className="cinematic-home">
      <section className="cinema-hero" aria-labelledby="hero-heading">
        <div className="wrap cinema-hero-grid">
          <div className="hero-copy">
            <h1 id="hero-heading">
              <span className="rise-line">
                <span>Built to think.</span>
              </span>{' '}
              <span className="rise-line">
                <span>Engineered</span>
              </span>{' '}
              <span className="rise-line">
                <span>
                  to <em>work.</em>
                </span>
              </span>
            </h1>
            <p className="hero-description">
              I build AI workflows, business applications and the cloud
              infrastructure that keeps them running.
            </p>
            <div className="hero-actions">
              <Link className="btn-solid" href="/projects">
                Explore my work
              </Link>
              <a
                className="text-link"
                href={documents.cv.href}
                download={documents.cv.filename}
              >
                Download CV
              </a>
            </div>
          </div>
          <div className="hero-system">
            <div
              className="discipline-switch"
              role="group"
              aria-label="Explore my disciplines"
            >
              {disciplines.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <HeroExperience active={active} />
          </div>
        </div>
      </section>
      <WorkShowcase />
      <section className="capability-section wrap reveal">
        <p className="cinema-eyebrow">What I bring</p>
        <h2>
          Connected thinking.
          <br />
          End-to-end execution.
        </h2>
        <div className="capability-columns">
          {disciplines.map(item => (
            <div key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
              <p className="capability-tools">{item.tools}</p>
            </div>
          ))}
        </div>
        <Link href="/what-i-do" className="text-link">
          Explore my capabilities
        </Link>
      </section>
      <section
        className="process-section wrap reveal"
        aria-labelledby="process-heading"
      >
        <div>
          <p className="cinema-eyebrow">How I work</p>
          <h2 id="process-heading">
            The details
            <br />
            make it <em>dependable.</em>
          </h2>
          <Link href="/experience" className="text-link">
            My experience
          </Link>
        </div>
        <div className="process-steps">
          {process.map((item, index) => (
            <div
              key={item.title}
              className={
                step === index ? 'process-step is-open' : 'process-step'
              }
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={step === index}
                  aria-controls={`process-panel-${index}`}
                  onClick={() => setStep(step === index ? -1 : index)}
                >
                  {item.title}
                  <b aria-hidden="true">{step === index ? '−' : '+'}</b>
                </button>
              </h3>
              <div id={`process-panel-${index}`} hidden={step !== index}>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="about-section">
        <div className="wrap about-grid reveal">
          <div>
            <p className="cinema-eyebrow">The person behind the systems</p>
            <h2>
              I’m Taf.
              <br />A builder at heart.
            </h2>
            <p>
              I work across software, automation and cloud infrastructure,
              connecting the pieces that turn an idea into something people can
              use.
            </p>
            <p>
              I care about the work after launch: clear documentation, useful
              logs, recoverable failures and software that earns its place in
              someone’s day.
            </p>
          </div>
          <figure className="cinema-quote">
            <blockquote>“{testimonial.quote}”</blockquote>
            <figcaption>
              <strong>{testimonial.author}</strong>
              <span>
                {testimonial.title}, {testimonial.company}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section
        className="start-paths wrap reveal"
        aria-labelledby="paths-heading"
      >
        <p className="cinema-eyebrow">Your next step</p>
        <h2 id="paths-heading">
          Find <em>your way in.</em>
        </h2>
        <div className="path-grid">
          <Link href="/experience">
            <h3>A builder for your team.</h3>
            <p>Experience, skills and a CV you can take with you.</p>
            <span className="text-link">Meet the engineer</span>
          </Link>
          <Link href="/spreadsheet-escape">
            <h3>Your process. Working better.</h3>
            <p>
              Turn scattered records and repeated tasks into useful software.
            </p>
            <span className="text-link">Explore the approach</span>
          </Link>
          <Link href="/what-i-do">
            <h3>Connect the moving parts.</h3>
            <p>
              AI workflows, integrations and infrastructure built to work
              together.
            </p>
            <span className="text-link">See what I do</span>
          </Link>
        </div>
      </section>
      <section className="cinema-contact wrap reveal">
        <p className="cinema-eyebrow">Have a challenge worth solving?</p>
        <h2>
          <span className="rise-line">
            <span>Let’s build</span>
          </span>{' '}
          <span className="rise-line">
            <span>
              something <em>useful.</em>
            </span>
          </span>
        </h2>
        <p>{availability}</p>
        <div>
          <Link href="/contact" className="btn-solid">
            Start a conversation
          </Link>
          <a
            href={`mailto:${personal.socialLinks.email}`}
            className="text-link"
          >
            {personal.socialLinks.email}
          </a>
        </div>
      </section>
    </main>
  );
}
