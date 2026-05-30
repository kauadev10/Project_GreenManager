import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';
import { LayoutDashboard, Leaf } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import ProductDetails from './pages/ProductDetails';

const Layout = () => (
  <div style={{ fontFamily: 'system-ui, sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
    <header style={{ backgroundColor: '#2e7d32', color: 'white', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Leaf size={24} />
        <h1 style={{ margin: 0, fontSize: '1.25rem' }}>GreenManager</h1>
      </div>
      <nav>
        <ul style={{ listStyle: 'none', display: 'flex', gap: '1.5rem', margin: 0 }}>
          <li>
            <Link to="/" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <LayoutDashboard size={18} /> Dashboard
            </Link>
          </li>
        </ul>
      </nav>
    </header>

    <main style={{ flex: 1, padding: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <Outlet />
    </main>

    <footer style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f5f5f5', color: '#666' }}>
      <p>&copy; 2026 GreenManager</p>
    </footer>
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="product/:id" element={<ProductDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
