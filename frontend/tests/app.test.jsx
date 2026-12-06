import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import App from '../src/App.jsx';
import { TooltipProvider } from '../src/components/ui/tooltip.jsx';
import { EMAIL_LENGTHS, WRITING_TONES } from '../src/constants/emailOptions.js';
import { DashboardPage } from '../src/modules/dashboard/DashboardPage.jsx';
import { LengthSelector } from '../src/modules/length-control/LengthSelector.jsx';
import { ToneSelector } from '../src/modules/tone-selection/ToneSelector.jsx';
import { AiInfoPage } from '../src/pages/AiInfoPage.jsx';
import { SitemapPage } from '../src/pages/SitemapPage.jsx';
import { TopicalMapPage } from '../src/pages/TopicalMapPage.jsx';
import {
  formatFullEmail,
  generateFormSchema,
  sendFormSchema,
} from '../src/utils/validation.js';

describe('Configuration and validation utilities', () => {
  it('defines all 5 writing tones and 3 email lengths', () => {
    expect(WRITING_TONES.map((t) => t.id)).toEqual([
      'professional',
      'formal',
      'friendly',
      'concise',
      'persuasive',
    ]);
    expect(EMAIL_LENGTHS.map((l) => l.id)).toEqual(['short', 'medium', 'detailed']);
  });

  it('validates generation and send forms via Zod', () => {
    expect(
      generateFormSchema.safeParse({
        description: 'hi',
        tone: 'formal',
        length: 'short',
      }).success
    ).toBe(false);

    expect(
      generateFormSchema.safeParse({
        description: 'Request a frontend internship opportunity.',
        tone: 'formal',
        length: 'medium',
      }).success
    ).toBe(true);

    expect(
      sendFormSchema.safeParse({
        to: 'bad-email',
        subject: 'Hello',
        body: 'World',
      }).success
    ).toBe(false);

    expect(formatFullEmail('Hello', 'Body text')).toBe('Subject: Hello\n\nBody text');
  });
});

describe('Workspace & Landing Page UI', () => {
  it('allows selecting writing tone and email length', () => {
    const onToneChange = vi.fn();
    const onLengthChange = vi.fn();

    render(
      <>
        <ToneSelector value="professional" onChange={onToneChange} />
        <LengthSelector value="medium" onChange={onLengthChange} />
      </>
    );

    fireEvent.click(screen.getByRole('radio', { name: 'Formal' }));
    expect(onToneChange).toHaveBeenCalledWith('formal');

    fireEvent.click(screen.getByRole('radio', { name: 'Short' }));
    expect(onLengthChange).toHaveBeenCalledWith('short');
  });

  it('renders the Landing Page at root route with standalone S logo and workspace CTA', async () => {
    render(<App />);
    expect(
      await screen.findByRole('heading', { level: 1, name: /Write emails that/i })
    ).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /Start Writing/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByAltText('SENT folded S mark').length).toBeGreaterThan(0);
  });

  it('renders the Dashboard email composition workspace with sidebar modes', () => {
    render(
      <MemoryRouter>
        <TooltipProvider>
          <DashboardPage health={null} />
        </TooltipProvider>
      </MemoryRouter>
    );
    expect(screen.getByText('AI Email Composition Studio')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Write Email/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Improve Email/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Rewrite Email/i })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /^Personas/i }).length).toBeGreaterThan(0);
    expect(screen.getByLabelText(/Writing Persona/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Generate Email/i })).toBeDisabled();
    expect(screen.getByLabelText('Subject')).toBeInTheDocument();
    expect(screen.getByLabelText('Email Body')).toBeInTheDocument();
  });

  it('renders HTML Sitemap, Topical Map (with Info Gain & ICP Keywords), and AI Info pages', () => {
    render(
      <MemoryRouter>
        <SitemapPage />
        <TopicalMapPage />
        <AiInfoPage />
      </MemoryRouter>
    );
    expect(screen.getByText('SENT Site Directory')).toBeInTheDocument();
    expect(screen.getByText(/Topical Map, Info Gain Stacking/i)).toBeInTheDocument();
    expect(screen.getByText(/ICP Keyword Research Matrix/i)).toBeInTheDocument();
    expect(screen.getByText(/SENT — Canonical Product & AI Facts/i)).toBeInTheDocument();
  });
});
