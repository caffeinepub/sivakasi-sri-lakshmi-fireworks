import { useQuery } from '@tanstack/react-query';
import { useActor } from '../hooks/useActor';
import ProductCard from '../components/ProductCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';
import type { Product } from '../backend';

export default function ProductsPage() {
  const { actor, isFetching: actorFetching } = useActor();

  const { data: products, isLoading, error } = useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProducts();
    },
    enabled: !!actor && !actorFetching,
  });

  const categories = [
    { id: 'flowerPots', name: 'Flower Pots', icon: '🌸' },
    { id: 'sparklers', name: 'Sparklers', icon: '✨' },
    { id: 'chakkars', name: 'Chakkars', icon: '🎡' },
    { id: 'rockets', name: 'Rockets', icon: '🚀' },
    { id: 'bombs', name: 'Bombs', icon: '💣' },
    { id: 'fancyCrackers', name: 'Fancy Crackers', icon: '🎆' },
    { id: 'kidsCrackers', name: 'Kids Crackers', icon: '👶' },
    { id: 'giftBoxes', name: 'Gift Boxes', icon: '🎁' },
    { id: 'newArrivals', name: 'New Arrivals', icon: '🆕' },
  ];

  const groupedProducts = categories.map((category) => ({
    ...category,
    products: products?.filter((p) => p.category === category.id) || [],
  }));

  return (
    <div className="container px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold text-festive-red md:text-5xl">
          Buy Crackers Online - Sivakasi Fireworks
        </h1>
        <p className="text-lg text-muted-foreground">
          Premium Sivakasi crackers at best prices. Wholesale and retail orders available.
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-8">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load products. Please try again later.
          </AlertDescription>
        </Alert>
      )}

      {isLoading ? (
        <div className="space-y-12">
          {categories.map((category) => (
            <div key={category.id}>
              <Skeleton className="mb-6 h-10 w-64" />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                  <Skeleton key={i} className="h-96" />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-12">
          {groupedProducts.map((category) => (
            category.products.length > 0 && (
              <section key={category.id}>
                <h2 className="mb-6 flex items-center text-2xl font-bold text-festive-red md:text-3xl">
                  <span className="mr-3 text-3xl">{category.icon}</span>
                  {category.name}
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {category.products.map((product) => (
                    <ProductCard key={Number(product.id)} product={product} />
                  ))}
                </div>
              </section>
            )
          ))}
        </div>
      )}

      {!isLoading && products && products.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-lg text-muted-foreground">
            No products available at the moment. Please check back later.
          </p>
        </div>
      )}
    </div>
  );
}
