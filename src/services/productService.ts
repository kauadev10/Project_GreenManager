export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  description: string;
}

const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: "Painel Solar 100W", category: "Energia", price: 450.00, stock: 15, description: "Painel fotovoltaico de alta eficiência." },
  { id: 2, name: "Lâmpada LED Inteligente", category: "Iluminação", price: 89.90, stock: 42, description: "Baixo consumo e controle via app." },
  { id: 3, name: "Purificador de Água Eco", category: "Eletro", price: 299.00, stock: 8, description: "Filtro biodegradável de longa duração." },
  { id: 4, name: "Bateria Recarregável AA", category: "Energia", price: 45.00, stock: 120, description: "Pacote com 4 unidades ecológicas." },
];

export const ProductService = {
  async getProducts(): Promise<Product[]> {
    // Simula latência de rede
    return new Promise((resolve) => {
      setTimeout(() => resolve(MOCK_PRODUCTS), 800);
    });
  },

  async getProductById(id: number): Promise<Product | undefined> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(MOCK_PRODUCTS.find(p => p.id === id)), 400);
    });
  }
};
