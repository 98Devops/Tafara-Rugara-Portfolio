import { portfolioData } from '@/data/portfolio';
import { PageIntro, NextChapter } from '@/components/PageIntro';
import { DownloadLinks } from '@/components/DownloadLinks';

export default function Experience() {
  return (
    <main className="cinematic-home inner-page">
      <PageIntro
        label="Experience"
        title="Built on experience."
        emphasis="Always building forward."
        description="A foundation in Linux, cloud and DevOps. Hands-on work in automation and full-stack software. The same curiosity, applied across the system."
      >
        <DownloadLinks />
      </PageIntro>
      <section
        className="wrap experience-stories"
        aria-label="Professional experience"
      >
        {portfolioData.experience.map(experience => (
          <article className="experience-story reveal" key={experience.company}>
            <div className="experience-date">
              <strong>{experience.duration}</strong>
              <p>{experience.location}</p>
            </div>
            <div className="experience-body">
              <h2>{experience.position}</h2>
              <p className="experience-company">{experience.company}</p>
              <p className="experience-focus">{experience.impact}</p>
              <ul>
                {experience.achievements.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>{experience.technologies.join(', ')}</p>
            </div>
          </article>
        ))}
      </section>
      <section className="credentials-band">
        <div className="wrap reveal">
          <div>
            <p className="cinema-eyebrow">Foundations & continued learning</p>
            <h2>
              The learning
              <br />
              doesn’t stop at launch.
            </h2>
          </div>
          <div className="credential-list">
            <article>
              <div>
                <small>Certified, Oct 2024 – Oct 2027</small>
                <h3>Cloud Practitioner</h3>
                <p>Amazon Web Services</p>
              </div>
            </article>
            <article>
              <div>
                <small>In progress</small>
                <h3>Solutions Architect — Associate</h3>
                <p>Continued study · SAA-C03</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <NextChapter
        title="See what it became."
        href="/projects"
        action="Explore the projects"
      />
    </main>
  );
}
