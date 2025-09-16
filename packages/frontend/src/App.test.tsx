import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// Test wrapper component
const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <BrowserRouter>
    {children}
  </BrowserRouter>
);

describe('App', () => {
  it('renders without crashing', () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>
    );
    
    // Check if the header is rendered
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('renders the home page by default', () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>
    );
    
    // Check for home page content
    expect(screen.getByText('Healthy Food')).toBeInTheDocument();
    expect(screen.getByText('Delivered Fresh')).toBeInTheDocument();
  });
});
