/**
 * Hospital Management System - Card Component Tests (TDD)
 * Following mattpocock-skills: strict types, proper error handling
 */

import { render, screen } from '@testing-library/react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './card';

describe('Card', () => {
  it('renders card with default styling', () => {
    render(<Card>Card content</Card>);
    const card = screen.getByText('Card content').closest('.bg-white');
    expect(card).toHaveClass('bg-white');
    expect(card).toHaveClass('border');
    expect(card).toHaveClass('shadow-sm');
  });

  it('renders elevated variant', () => {
    render(<Card variant="elevated">Card content</Card>);
    const card = screen.getByText('Card content').closest('.bg-white');
    expect(card).toHaveClass('shadow-md');
  });

  it('renders outlined variant', () => {
    render(<Card variant="outlined">Card content</Card>);
    const card = screen.getByText('Card content').closest('.bg-transparent');
    expect(card).toHaveClass('bg-transparent');
  });

  it('applies custom className', () => {
    render(<Card className="custom-card">Content</Card>);
    expect(screen.getByText('Content').closest('.custom-card')).toBeInTheDocument();
  });

  it('renders CardHeader with correct structure', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Title</CardTitle>
          <CardDescription>Description</CardDescription>
        </CardHeader>
        <CardContent>Content</CardContent>
      </Card>
    );
    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByText('Description')).toBeInTheDocument();
  });

  it('renders CardContent', () => {
    render(
      <Card>
        <CardContent>Content</CardContent>
      </Card>
    );
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('renders CardFooter', () => {
    render(
      <Card>
        <CardFooter>Footer content</CardFooter>
      </Card>
    );
    expect(screen.getByText('Footer content')).toBeInTheDocument();
  });

  it('applies spacing classes to CardHeader', () => {
    render(<CardHeader className="test-header">Header</CardHeader>);
    const header = screen.getByText('Header').closest('.p-6');
    expect(header).toHaveClass('test-header');
  });

  it('applies spacing classes to CardContent', () => {
    render(<CardContent className="test-content">Content</CardContent>);
    const content = screen.getByText('Content').closest('.p-6');
    expect(content).toHaveClass('test-content');
  });

  it('applies flex layout to CardFooter', () => {
    render(<CardFooter className="test-footer">Footer</CardFooter>);
    const footer = screen.getByText('Footer').closest('.flex');
    expect(footer).toHaveClass('test-footer');
  });
});