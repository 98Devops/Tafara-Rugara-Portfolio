import Link from 'next/link';
import { portfolioData } from '@/data/portfolio';
import { DownloadLinks } from '@/components/DownloadLinks';

const pages = [
  ['Home', '/'],
  ['What I Do', '/what-i-do'],
  ['Projects', '/projects'],
  ['Experience', '/experience'],
  ['Contact', '/contact'],
  ['Spreadsheet Escape', '/spreadsheet-escape'],
];

const socialNames: Record<string, string> = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  whatsapp: 'WhatsApp',
  email: 'Email',
};

export default function Footer() {
  return (
    <footer className="cinema-footer">
      <div className="wrap">
        <Link href="/" className="footer-wordmark">
          Tafara Rugara
        </Link>
        <div className="footer-middle">
          <nav className="footer-navigation" aria-label="Footer">
            {pages.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="footer-navigation">
            {Object.entries(portfolioData.personal.socialLinks).map(
              ([label, href]) =>
                href && (
                  <a
                    key={label}
                    href={label === 'email' ? 'mailto:' + href : href}
                    target={label === 'email' ? undefined : '_blank'}
                    rel="noopener noreferrer"
                  >
                    {socialNames[label]}
                  </a>
                )
            )}
          </div>
          <div className="footer-navigation">
            <DownloadLinks compact />
            <Link href="/contact#book">Book a call</Link>
          </div>
        </div>
        <p className="footer-baseline">
          © {new Date().getFullYear()} Tafara Rugara
        </p>
      </div>
    </footer>
  );
}
