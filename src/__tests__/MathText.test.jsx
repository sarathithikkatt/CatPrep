import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import { MathText } from '../components/MathText';

describe('MathText', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders inline KaTeX expressions delimited by $...$', () => {
    const { container } = render(<MathText text="Solve $x^2 + y^2 = 25$ for $x > 0$." />);
    const katexEls = container.querySelectorAll('.katex');
    expect(katexEls.length).toBe(2);
    expect(container.textContent).toContain('Solve');
  });

  it('renders block KaTeX display formulas delimited by $$...$$', () => {
    const { container } = render(<MathText text={'Formula:\n$$\\frac{a}{b} = c$$'} />);
    const displayMath = container.querySelectorAll('.katex-display');
    expect(displayMath.length).toBe(1);
    expect(container.textContent).toContain('Formula:');
  });

  it('gracefully falls back without throwing on malformed LaTeX', () => {
    const { container } = render(
      <MathText text="Broken $\\frac{1$ and valid **bold** text" />
    );
    expect(container.querySelector('strong')?.textContent).toBe('bold');
    expect(container.textContent).toContain('Broken');
  });
});
