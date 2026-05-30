import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { Eye, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const { products, loading, error } = useProducts();

  if (loading) return <div aria-live="polite">Carregando estoque...</div>;
  if (error) return <div style={{ color: 'red' }} role="alert">{error}</div>;

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem', color: '#1b5e20' }}>Painel de Estoque Sustentável</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {products.map(product => (
          <article
            key={product.id}
            style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.25rem', display: 'flex', flexDirection: 'column', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}
          >
            <h3 style={{ margin: '0 0 0.5rem 0' }}>{product.name}</h3>
            <span style={{ fontSize: '0.875rem', color: '#666', marginBottom: '1rem' }}>{product.category}</span>

            <div style={{ marginBottom: '1.5rem' }}>
              <p style={{ margin: '0.25rem 0' }}><strong>Preço:</strong> R$ {product.price.toFixed(2)}</p>
              <p style={{ margin: '0.25rem 0', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <strong>Estoque:</strong> {product.stock}
                {product.stock < 10 && (
                  <span title="Estoque Baixo">
                    <AlertCircle size={16} color="#d32f2f" />
                  </span>
                )}
              </p>
            </div>

            <Link
              to={`/product/${product.id}`}
              style={{
                marginTop: 'auto',
                backgroundColor: '#2e7d32',
                color: 'white',
                textDecoration: 'none',
                textAlign: 'center',
                padding: '0.5rem',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <Eye size={18} /> Ver Detalhes
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
