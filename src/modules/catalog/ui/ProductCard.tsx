import { Product } from '../domain/product.entity';
import { ShoppingBag, FileText } from 'lucide-react'; // Ícones otimizados

interface ProductCardProps {
  product: Product;
}

/**
 * Componente atômico para exibição de item de catálogo.
 * Otimizado para CLS (Cumulative Layout Shift) com aspect-ratio fixo na imagem.
 */
export function ProductCard({ product }: ProductCardProps) {
  const formattedPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(product.priceInCents / 100);

  return (
    <article className="group relative flex flex-col bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden hover:border-neutral-700 transition-colors duration-300">
      {/* Container de Imagem com Aspect Ratio e Overlay */}
      <div className="relative aspect-[4/3] bg-neutral-800 overflow-hidden">
        <img 
          src={product.coverImageUrl} 
          alt={product.title}
          loading="lazy"
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        
        {/* Badge de Formato */}
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md border border-white/10 flex items-center gap-1.5">
          <FileText size={14} className="text-neutral-300" />
          <span className="text-xs font-medium text-white tracking-wide">
            {product.fileFormat}
          </span>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white leading-tight group-hover:text-blue-400 transition-colors">
            {product.title}
          </h3>
          <p className="mt-2 text-sm text-neutral-400 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
          <span className="text-xl font-bold text-white">
            {formattedPrice}
          </span>
          
          <button 
            type="button"
            className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg text-sm font-semibold hover:bg-neutral-200 transition-colors active:scale-95"
          >
            <ShoppingBag size={18} />
            Comprar
          </button>
        </div>
      </div>
    </article>
  );
}