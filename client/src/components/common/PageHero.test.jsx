import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PageHero from './PageHero';

describe('PageHero', () => {
  it('renders title and subtitle', () => {
    render(<PageHero title="Test Title" subtitle="Test subtitle" />);

    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test subtitle')).toBeInTheDocument();
  });
});
