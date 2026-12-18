import Link from 'next/link';

export function PageIntro({
  label,
  title,
  emphasis,
  description,
  children,
}: {
  label: string;
  title: string;
  emphasis: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="inner-intro wrap">
      <p className="cinema-eyebrow">{label}</p>
      <h1>
        {title}
        <br />
        <em>{emphasis}</em>
      </h1>
      <p className="inner-description">{description}</p>
      {children && <div className="intro-aside">{children}</div>}
    </header>
  );
}

export function NextChapter({
  title = 'Let’s make it work.',
  href = '/contact',
  action = 'Start a conversation',
}: {
  title?: string;
  href?: string;
  action?: string;
}) {
  return (
    <section className="next-chapter wrap reveal">
      <h2>{title}</h2>
      <Link href={href} className="btn-solid">
        {action}
      </Link>
    </section>
  );
}
