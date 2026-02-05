import { InMemoryProductRepository } from '@/modules/catalog/infra/in-memory-product.repository';
import { GetFeaturedProducts } from '@/modules/catalog/usecases/get-featured-products';
import { ProductCard } from '@/modules/catalog/ui/ProductCard';

/**
 * Factory Function para Injeção de Dependência.
 * Em um cenário real, isso poderia vir de um container de DI (ex: Inversify),
 * mas para Server Components, instanciar direto é performático e seguro.
 */
function makeGetFeaturedProducts() {
  const repository = new InMemoryProductRepository();
  return new GetFeaturedProducts(repository);
}

export default async function Home() {
  // 1. Instanciação do Caso de Uso
  const getFeaturedProducts = makeGetFeaturedProducts();
  
  // 2. Execução da Regra de Negócio (Server-Side)
  const result = await getFeaturedProducts.execute();

  // 3. Tratamento de Erro (Fail Safe UI)
  if (result.isErr()) {
    console.error(result.error); // Log server-side para observabilidade
    return (
      <div className="flex h-screen items-center justify-center bg-neutral-950">
        <div className="text-center space-y-4">
          <h2 className="text-red-500 text-xl font-bold">Serviço Indisponível</h2>
          <p className="text-neutral-400">Não foi possível carregar o catálogo.</p>
        </div>
      </div>
    );
  }

  const products = result.value;

  // 4. Renderização (Presentation)
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-blue-500/30">
      {/* Hero Section */}
      <section className="border-b border-neutral-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900 via-neutral-950 to-neutral-950">
        <div className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-600">
            Digital Assets Store
          </h1>
          <p className="mt-6 text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Arquivos de alta fidelidade, templates e recursos exclusivos para 
            desenvolvedores que buscam excelência técnica.
          </p>
        </div>
      </section>

      {/* Product Grid Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-semibold text-white tracking-tight">
            Lançamentos Recentes
          </h2>
          <span className="text-xs font-medium text-neutral-500 uppercase tracking-wider border border-neutral-800 px-3 py-1 rounded-full">
            {products.length} Produtos
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}