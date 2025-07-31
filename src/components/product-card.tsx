import Image from "next/image"
import Link from "next/link"
import type { Product } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart } from "lucide-react"

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const isOutOfStock = product.stock_quantity <= 0;

  return (
    <Card className="w-full flex flex-col transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/products/${product.id}`}>
            <div className="relative aspect-video">
                <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover rounded-t-lg"
                    data-ai-hint="product item"
                />
            </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <Link href={`/products/${product.id}`}>
          <CardTitle className="text-lg font-headline hover:text-primary transition-colors">{product.name}</CardTitle>
        </Link>
        <CardDescription className="mt-2 line-clamp-2 text-sm">{product.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 flex items-center justify-between">
        <div className="flex flex-col">
            <p className="text-lg font-semibold">${product.price.toFixed(2)}</p>
            {isOutOfStock ? (
                <Badge variant="destructive">Out of Stock</Badge>
            ) : (
                <Badge variant="outline">In Stock</Badge>
            )}
        </div>
        <Button size="sm" disabled={isOutOfStock}>
            <ShoppingCart className="mr-2 h-4 w-4" />
            Add to Cart
        </Button>
      </CardFooter>
    </Card>
  )
}
