import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Product, ProductService } from '../services/productService';
import { ChevronLeft, Save } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      const data = await ProductService.getProductById(Number(id));
      if (data) setProduct(data);
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div>Carregando detalhes...</div>;
  if (!product) return <div>Produto não encontrado.</div>;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <button 
        onClick={() => navigate(-1)} 
        style={{ background: 'none', border: 'none', color: '#2e7d32', cursor: 'pointer', display: 'flex', alignItems: 'center', marginBottom: '1rem', padding: 0 }}
      >
        <ChevronLeft size={20} /> Voltar para Dashboard
      </button>

      <section style={{ backgroundColor: 'white', border: '1px solid #ddd', padding: '2rem', borderRadius: '12px', color: '#333' }}>
        <h2 style={{ marginTop: 0, color: '#1b5e20' }}>Gerenciar Produto</h2>
        
        <form onSubmit={(e) => { e.preventDefault(); alert('Dados salvos (Simulação)'); navigate('/'); }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label htmlFor="name" style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold', color: '#444' }}>Nome do Produto</label>
            <input 
              id="name" 
              defaultValue={product.name} 
              style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#fff', color: '#000' }} 
              required
            />
          </div>

          <div>
            <label htmlFor="desc" style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold', color: '#444' }}>Descrição</label>
            <textarea 
              id="desc" 
              defaultValue={product.description} 
              rows={4}
              style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#fff', color: '#000' }} 
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label htmlFor="price" style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold', color: '#444' }}>Preço (R$)</label>
              <input id="price" type="number" step="0.01" defaultValue={product.price} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#fff', color: '#000' }} />
            </div>
            <div>
              <label htmlFor="stock" style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold', color: '#444' }}>Estoque</label>
              <input id="stock" type="number" defaultValue={product.stock} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#fff', color: '#000' }} />
            </div>
          </div>

          <button 
            type="submit"
            style={{ 
              marginTop: '1rem', 
              backgroundColor: '#2e7d32', 
              color: 'white', 
              border: 'none', 
              padding: '0.75rem', 
              borderRadius: '6px', 
              cursor: 'pointer',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}
          >
            <Save size={20} /> Salvar Alterações
          </button>
        </form>
      </section>
    </div>
  );
};

export default ProductDetails;
