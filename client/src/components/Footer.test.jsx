// @vitest-environment jsdom
// Footer.test.jsx - unit tests for the Footer component
import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import '@testing-library/jest-dom/vitest';
import Footer from './Footer';

afterEach(() => {
  cleanup();
});

describe('Footer', () => {
  it('shows the team name', () => {
    render(<Footer />);
    expect(screen.getByText(/Northern Byte/i)).toBeInTheDocument();
  });

  it('shows the copyright year', () => {
    render(<Footer />);
    expect(screen.getByText(/2026/)).toBeInTheDocument();
  });

  it('renders a footer element', () => {
    render(<Footer />);
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});