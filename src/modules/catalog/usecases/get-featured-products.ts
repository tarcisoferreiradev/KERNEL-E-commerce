import { IProductRepository } from '../domain/product.repository';
import { Product } from '../domain/product.entity';
import { AppError } from '@/core/errors/AppError';
import { Result } from 'neverthrow';

export class GetFeaturedProducts {
  // Injeção de dependência via construtor para facilitar testes unitários (Mocking)
  constructor(private readonly productRepository: IProductRepository) {}

  /**
   * Executa a lógica de recuperação de produtos destacados.
   * Pode incluir regras futuras como: Cache-aside, Analytics ou Filtragem de estoque.
   */
  async execute(): Promise<Result<Product[], AppError>> {
    const result = await this.productRepository.getFeaturedProducts();

    if (result.isErr()) {
      return result;
    }

    const products = result.value;

    // Exemplo de Regra de Negócio: Ordenação forçada por data no client-side da aplicação
    // (Caso o banco não garanta a ordem ou para override manual)
    const sortedProducts = products.sort((a, b) => 
      b.createdAt.getTime() - a.createdAt.getTime()
    );

    return result.map(() => sortedProducts);
  }
}