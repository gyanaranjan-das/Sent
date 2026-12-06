import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EMAIL_LENGTHS, WRITING_TONES } from '../src/constants/emailOptions.js';
import { LengthSelector } from '../src/components/workspace/LengthSelector.jsx';
import { ToneSelector } from '../src/components/workspace/ToneSelector.jsx';
import {
  formatFullEmail,
  generateFormSchema,
  sendFormSchema,
} from '../src/utils/validation.js';
import App from '../src/App.jsx';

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

describe('Workspace UI components', () => {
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

  it('renders the main SENT workspace with generate and editor panels', () => {
    render(<App />);
    expect(screen.getByText('AI Email Composition Studio')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Generate Email/i })).toBeDisabled();
    expect(screen.getByLabelText('Subject')).toBeInTheDocument();
    expect(screen.getByLabelText('Email Body')).toBeInTheDocument();
  });
});
