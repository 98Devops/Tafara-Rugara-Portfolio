import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CinematicHome } from '../CinematicHome';
import { portfolioData } from '@/data/portfolio';
import { availability } from '@/data/site';

describe('Cinematic portfolio', () => {
  it('keeps the hero to the headline, subtext, two actions and one panel', () => {
    render(<CinematicHome />);
    const hero = screen.getByRole('region', { name: /Built to think/ });
    expect(
      within(hero)
        .getAllByRole('link')
        .map(link => link.textContent || link.getAttribute('aria-label'))
    ).toEqual(['Explore my work', 'Download CV', 'See the Munda project']);
    expect(
      within(hero)
        .getAllByRole('button')
        .map(button => button.textContent)
    ).toEqual(['Automation', 'Applications', 'Cloud']);
    expect(within(hero).queryByText(availability)).not.toBeInTheDocument();
  });

  it('states availability and location once, in the contact section', () => {
    render(<CinematicHome />);
    expect(screen.getAllByText(availability)).toHaveLength(1);
  });

  it('lets visitors explore disciplines without leaving the page', async () => {
    const user = userEvent.setup();
    render(<CinematicHome />);
    await user.click(screen.getByRole('button', { name: 'Cloud' }));
    expect(screen.getByRole('button', { name: 'Cloud' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(screen.getByRole('button', { name: 'Automation' })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
    expect(screen.getByText('Deploy')).toBeVisible();
    expect(
      screen.getByRole('link', { name: 'See the cloud projects' })
    ).toHaveAttribute('href', '/projects#aws-cloud-resume');
  });

  it('expands the selected process step and collapses the previous step', async () => {
    const user = userEvent.setup();
    render(<CinematicHome />);
    await user.click(
      screen.getByRole('button', { name: /test the uncomfortable cases/i })
    );
    expect(
      screen.getByText(/Duplicate events. Partial payments./)
    ).toBeVisible();
    expect(
      screen.getByRole('button', { name: /understand the real problem/i })
    ).toHaveAttribute('aria-expanded', 'false');
  });

  it('preserves the existing CV destination and project actions', () => {
    render(<CinematicHome />);
    expect(screen.getByRole('link', { name: /^download cv/i })).toHaveAttribute(
      'href',
      portfolioData.personal.documents.cv
    );
    expect(
      screen.getByRole('link', { name: /explore my work/i })
    ).toHaveAttribute('href', '/projects');
  });
});
