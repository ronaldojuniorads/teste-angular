import { Product } from './product.model';

export const PRODUCTS: Product[] = [
  {
    id: 'acai-1l',
    size: '1',
    unit: 'litro',
    name: 'Açaí 1 Litro',
    description: 'Pra dividir (ou não). Rende até 4 tigelas cheias.',
    price: 39.9,
    servings: 'Serve de 3 a 4 pessoas',
    tag: 'Mais pedido',
  },
  {
    id: 'acai-700ml',
    size: '700',
    unit: 'ml',
    name: 'Açaí 700ml',
    description: 'O equilíbrio perfeito entre fartura e praticidade.',
    price: 29.9,
    servings: 'Serve de 2 a 3 pessoas',
  },
  {
    id: 'acai-500ml',
    size: '500',
    unit: 'ml',
    name: 'Açaí 500ml',
    description: 'Tamanho família pequena. Cremoso do primeiro ao último gole.',
    price: 22.9,
    servings: 'Serve 2 pessoas',
  },
  {
    id: 'acai-300ml',
    size: '300',
    unit: 'ml',
    name: 'Açaí 300ml',
    description: 'Individual, geladinho, na medida certa pra você.',
    price: 14.9,
    servings: 'Serve 1 pessoa',
    tag: 'Individual',
  },
];
