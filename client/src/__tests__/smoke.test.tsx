import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Router } from 'wouter';
import { ThemeProvider } from '@/contexts/ThemeContext';
import Home from '@/pages/Home';
import Dashboard from '@/pages/Dashboard';
import Farms from '@/pages/Farms';
import Fields from '@/pages/Fields';

// Helper to wrap components with necessary providers
function renderWithProviders(component: React.ReactElement) {
  return render(
    <ThemeProvider defaultTheme="light">
      <Router>
        {component}
      </Router>
    </ThemeProvider>
  );
}

describe('Smoke Tests - Pages Render Without Crashing', () => {
  it('renders Home page without crashing', () => {
    renderWithProviders(<Home />);
    expect(screen.getByText('سهول')).toBeInTheDocument();
  });

  it('renders Dashboard page without crashing', () => {
    renderWithProviders(<Dashboard />);
    const elements = screen.getAllByText('لوحة التحكم');
    expect(elements.length).toBeGreaterThan(0);
  });

  it('renders Farms page without crashing', () => {
    renderWithProviders(<Farms />);
    const elements = screen.getAllByText(/المزارع/i);
    expect(elements.length).toBeGreaterThan(0);
  });

  it('renders Fields page without crashing', () => {
    renderWithProviders(<Fields />);
    const elements = screen.getAllByText(/الحقول/i);
    expect(elements.length).toBeGreaterThan(0);
  });
});

describe('Smoke Tests - Key Elements Present', () => {
  it('Home page has CTA buttons', () => {
    renderWithProviders(<Home />);
    expect(screen.getByText('ابدأ الآن')).toBeInTheDocument();
    expect(screen.getByText('استكشف الحقول')).toBeInTheDocument();
  });

  it('Home page displays all features', () => {
    renderWithProviders(<Home />);
    expect(screen.getByText('إدارة المزارع')).toBeInTheDocument();
    expect(screen.getByText('صور الأقمار الصناعية')).toBeInTheDocument();
    expect(screen.getByText('تحليل NDVI')).toBeInTheDocument();
    expect(screen.getByText('التنبيهات الذكية')).toBeInTheDocument();
    expect(screen.getByText('الخرائط التفاعلية')).toBeInTheDocument();
    expect(screen.getByText('التقارير والتحليلات')).toBeInTheDocument();
  });

  it('Dashboard page has navigation', () => {
    renderWithProviders(<Dashboard />);
    const dashboardElements = screen.getAllByText('لوحة التحكم');
    expect(dashboardElements.length).toBeGreaterThan(0);
    const farmsElements = screen.getAllByText('المزارع');
    expect(farmsElements.length).toBeGreaterThan(0);
    const fieldsElements = screen.getAllByText('الحقول');
    expect(fieldsElements.length).toBeGreaterThan(0);
  });

  it('Farms page has add button', () => {
    renderWithProviders(<Farms />);
    const addButtons = screen.getAllByText('إضافة مزرعة');
    expect(addButtons.length).toBeGreaterThan(0);
  });

  it('Fields page has add button', () => {
    renderWithProviders(<Fields />);
    const addButtons = screen.getAllByText('إضافة حقل');
    expect(addButtons.length).toBeGreaterThan(0);
  });
});
