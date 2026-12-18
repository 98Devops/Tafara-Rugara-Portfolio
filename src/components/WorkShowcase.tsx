import Link from 'next/link';
import { ProjectMedia } from './ProjectMedia';

const features = [
  {
    id: 'trevis-property-management',
    name: 'Trevis',
    tone: 'trevis',
    text: 'Tenant records, payment coverage and reporting brought together for a real student-accommodation business.',
  },
  {
    id: 'munda',
    name: 'Munda',
    tone: 'munda',
    text: 'Farm inputs, offline capture and an auditable ledger.',
  },
  {
    id: 'runproduce',
    name: 'RunProduce',
    tone: 'runproduce',
    text: 'Connecting flock records, harvest planning and cashflow in a focused workflow for a broiler business.',
  },
  {
    id: 'iats',
    name: 'IATS',
    tone: 'iats',
    text: 'An asset-management product for schools, NGOs and businesses, with role-based access and a traceable chain of custody.',
  },
  {
    id: 'litho-solutions',
    name: 'Litho Solutions',
    tone: 'litho',
    text: 'A digital presence for geological surveying and exploration, designed to explain the service and make the next step obvious.',
  },
  {
    id: 'proair-zimbabwe',
    name: 'ProAir Zimbabwe',
    tone: 'proair',
    text: 'Clear services, direct WhatsApp access and a focused contact experience for an air-conditioning specialist in Zimbabwe.',
  },
];

export function WorkShowcase() {
  return (
    <section
      id="selected-work"
      className="wrap stack-showcase"
      aria-labelledby="work-heading"
    >
      <p className="cinema-eyebrow">Selected work</p>
      <h2 id="work-heading" className="reveal">
        Meet the <em>work.</em>
      </h2>
      <div className="showcase-layout">
        {features.map(item => (
          <article
            id={'featured-' + item.id}
            key={item.id}
            className={'showcase-panel reveal tone-' + item.tone}
            aria-labelledby={'title-' + item.id}
          >
            <ProjectMedia id={item.id} title={item.name} />
            <div className="panel-copy">
              <h3 id={'title-' + item.id}>{item.name}</h3>
              <p>{item.text}</p>
              <Link
                href={'/projects#' + item.id}
                className="text-link"
                aria-label={'Inside the build: ' + item.name}
              >
                Inside the build
              </Link>
            </div>
          </article>
        ))}
      </div>
      <Link href="/projects" className="text-link">
        Explore all projects
      </Link>
    </section>
  );
}
