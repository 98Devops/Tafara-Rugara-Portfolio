import { portfolioData } from '@/data/portfolio';
import { DownloadLinks } from '@/components/DownloadLinks';
import { site, availability } from '@/data/site';

export default function ContactInfo() {
  return (
    <aside className="contact-sidebar">
      <a className="contact-email" href={'mailto:' + site.email}>
        {site.email}
      </a>
      <p>{availability}</p>
      <div className="contact-routes">
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
          <span>
            WhatsApp<small>+263 777 553 271</small>
          </span>
        </a>
        <a
          href={portfolioData.personal.socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          href={portfolioData.personal.socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>
      <DownloadLinks />
    </aside>
  );
}
