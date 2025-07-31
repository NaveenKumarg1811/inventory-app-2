import Image from "next/image"
import { products } from "@/lib/data"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Star } from "lucide-react"
import ProductRecommendations from "./_components/product-recommendations"

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find(p => p.id === params.id)

  if (!product) {
    notFound()
  }

  const isOutOfStock = product.stock_quantity <= 0;

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="relative aspect-square">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover rounded-xl shadow-lg"
            data-ai-hint="product item"
          />
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl lg:text-4xl font-bold font-headline">{product.name}</h1>
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-5 w-5 ${i < 4 ? 'text-accent' : 'text-gray-300'}`} fill="currentColor" />
              ))}
            </div>
            <span className="text-muted-foreground text-sm">(123 reviews)</span>
          </div>
          <p className="text-3xl font-semibold">${product.price.toFixed(2)}</p>
          {isOutOfStock ? (
            <Badge variant="destructive" className="w-fit">Out of Stock</Badge>
          ) : (
            <Badge variant="default" className="w-fit">In Stock</Badge>
          )}
          <Separator />
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          <div className="flex gap-4 mt-auto pt-4">
            <Button size="lg" className="flex-1" disabled={isOutOfStock}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
            <Button size="lg" variant="outline" className="flex-1">
              Buy Now
            </Button>
          </div>
        </div>
      </div>
      <div className="mt-16">
        <ProductRecommendations productDescription={product.description} />
      </div>
    </div>
  )
}
