'use client';

import { useEffect, useState } from 'react';
import { fetchProductRecommendations } from '@/lib/actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, ServerCrash } from 'lucide-react';
import { ProductCard } from '@/components/product-card';
import { products } from '@/lib/data';

type ProductRecommendationsProps = {
  productDescription: string;
};

export default function ProductRecommendations({ productDescription }: ProductRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getRecommendations = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const result = await fetchProductRecommendations(productDescription);
        setRecommendations(result);
      } catch (err) {
        setError('Failed to load recommendations.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    getRecommendations();
  }, [productDescription]);

  // For demonstration, filter mock products based on recommendation names
  const recommendedProducts = products.filter(p => recommendations.includes(p.name)).slice(0, 4);
  // If AI gives back nothing, show some other products as fallback
  const fallbackProducts = products.slice(0, 4);

  const displayProducts = recommendedProducts.length > 0 ? recommendedProducts : fallbackProducts;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">You Might Also Like</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="flex items-center justify-center h-40 gap-2 text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span>Finding recommendations...</span>
          </div>
        )}
        {error && (
            <div className="flex items-center justify-center h-40 gap-2 text-destructive">
                <ServerCrash className="h-6 w-6" />
                <span>{error}</span>
            </div>
        )}
        {!isLoading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {displayProducts.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
