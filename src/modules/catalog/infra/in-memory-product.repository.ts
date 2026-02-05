import { IProductRepository } from '../domain/product.repository';
import { Product } from '../domain/product.entity';
import { AppError } from '@/core/errors/AppError';
import { err, ok, Result } from 'neverthrow';
import { v4 as uuidv4 } from 'uuid'; // Instalar uuid se necessário: npm i uuid @types/uuid

// Mock Data: Simulação de banco de dados
const MOCK_PRODUCTS: Product[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440000',
    title: 'Design System Premium Kit',
    slug: 'design-system-premium',
    description: 'Biblioteca completa de componentes Figma para React.',
    priceInCents: 14900, // R$ 149,00
    coverImageUrl: 'https://placehold.co/600x400/1a1a1a/ffffff?text=DS',
    fileFormat: 'ZIP',
    fileSize: '1.2GB',
    isAvailable: true,
    createdAt: new Date(),
  },
  {
    id: '7b5c8400-e29b-41d4-a716-446655440001',
    title: 'E-book: Arquitetura Frontend',
    slug: 'ebook-arquitetura-frontend',
    description: 'Guia definitivo sobre Clean Architecture no React.',
    priceInCents: 4990, // R$ 49,90
    coverImageUrl: 'https://placehold.co/600x400/2a2a2a/ffffff?text=Book',
    fileFormat: 'PDF',
    fileSize: '15MB',
    isAvailable: true,
    createdAt: new Date(),
  }
];

export class InMemoryProductRepository implements IProductRepository {
  async getFeaturedProducts(): Promise<Result<Product[], AppError>> {
    // Simula latência de rede
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return ok(MOCK_PRODUCTS.filter(p => p.isAvailable));
  }

  async getProductBySlug(slug: string): Promise<Result<Product, AppError>> {
    await new Promise(resolve => setTimeout(resolve, 300));

    const product = MOCK_PRODUCTS.find(p => p.slug === slug);

    if (!product) {
      return err(new AppError('RESOURCE_NOT_FOUND', `Produto com slug "${slug}" não encontrado.`));
    }

    return ok(product);
  }
}