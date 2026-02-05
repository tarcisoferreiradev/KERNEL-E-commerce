import { Result } from 'neverthrow';
import { AppError } from '@/core/errors/AppError';
import { Product } from './product.entity';

export interface IProductRepository {
  /**
   * Retorna lista de produtos ativos para a vitrine.
   * Deve implementar paginação ou limit em implementações futuras.
   */
  getFeaturedProducts(): Promise<Result<Product[], AppError>>;

  /**
   * Busca detalhada por Slug para geração estática (SSG/ISR) ou dinâmica (SSR).
   */
  getProductBySlug(slug: string): Promise<Result<Product, AppError>>;
}