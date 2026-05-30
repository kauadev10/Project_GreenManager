import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Dashboard from '../pages/Dashboard';
import { BrowserRouter } from 'react-router-dom';

// Mock do hook useProducts
vi.mock('../hooks/useProducts', () => ({
  useProducts: () => ({
    products: [
      { id: 1, name: 'Produto Teste', category: 'Eco', price: 10, stock: 5, description: 'Desc' }
    ],
    loading: false,
    error: null
  })
}));

describe('Dashboard Component', () => {
  it('deve renderizar o título corretamente', () => {
    render(
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    );
    expect(screen.getByText(/Painel de Estoque Sustentável/i)).toBeInTheDocument();
  });

  it('deve exibir o nome do produto vindo do mock', () => {
    render(
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    );
    expect(screen.getByText('Produto Teste')).toBeInTheDocument();
  });
});
