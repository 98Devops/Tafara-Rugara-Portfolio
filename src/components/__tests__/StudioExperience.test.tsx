import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, ThemeToggle } from '../ThemeProvider';
import { HeroExperience } from '../HeroExperience';
import { ProjectMedia } from '../ProjectMedia';
import { WorkShowcase } from '../WorkShowcase';

afterEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});
describe('Studio themes and project media', () => {
  it('restores a saved theme, switches it and keeps the choice after remount', async () => {
    localStorage.setItem('tafara-theme', 'dark');
    const first = render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    await userEvent.click(
      screen.getByRole('button', { name: 'Switch to light theme' })
    );
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(localStorage.getItem('tafara-theme')).toBe('light');
    first.unmount();
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );
    expect(
      screen.getByRole('button', { name: 'Switch to dark theme' })
    ).toBeVisible();
  });
  it('rests on the final step and replays the sequence when the scene changes', () => {
    const view = render(<HeroExperience />);
    const steps = screen.getByRole('list');
    expect(screen.getByText('Connect')).toHaveAttribute('aria-current', 'step');
    view.rerender(<HeroExperience active={2} />);
    expect(screen.getByText('Deploy')).toHaveAttribute('aria-current', 'step');
    // A new list element is what restarts the one-shot CSS animation.
    expect(screen.getByRole('list')).not.toBe(steps);
    // The deck brings the active scene's screenshot to the front.
    const front = view.container.querySelector('[data-depth="0"] img');
    expect(front?.getAttribute('src')).toContain('litho');
  });
  it('shows each featured build as a screenshot, name, description and one link', () => {
    render(<WorkShowcase />);
    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(6);
    cards.forEach(card => {
      expect(within(card).getAllByRole('link')).toHaveLength(1);
      expect(within(card).getAllByRole('img')).toHaveLength(1);
    });
    expect(
      screen.getByRole('link', { name: 'Inside the build: Munda' })
    ).toHaveAttribute('href', '/projects#munda');
    expect(
      decodeURIComponent(
        screen
          .getByRole('img', { name: /Munda demo farm/ })
          .getAttribute('src')!
      )
    ).toContain('/images/work/munda.jpg');
  });
  it('provides both ProAir screenshots without navigating away', async () => {
    render(<ProjectMedia id="proair-zimbabwe" title="ProAir" />);
    HTMLDialogElement.prototype.showModal = function () {
      this.open = true;
    };
    await userEvent.click(
      screen.getByRole('button', { name: 'View ProAir screenshot' })
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Contact experience' })
    );
    expect(
      decodeURIComponent(
        screen
          .getByRole('img', { name: /ProAir contact page/ })
          .getAttribute('src')!
      )
    ).toContain('/images/work/proair-contact.jpg');
  });
});
