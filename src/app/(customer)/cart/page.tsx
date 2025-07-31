import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Minus, Plus, Trash2 } from "lucide-react"

const cartItems = [
  { id: 1, name: "Elegant Leather Wallet", price: 49.99, quantity: 1, image: "https://placehold.co/100x100.png" },
  { id: 2, name: "Wireless Bluetooth Headphones", price: 129.99, quantity: 1, image: "https://placehold.co/100x100.png" },
]

const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
const shipping = 5.00
const total = subtotal + shipping

export default function CartPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
        <h1 className="text-3xl font-bold mb-8 font-headline">Your Cart</h1>
        <div className="grid md:grid-cols-[1fr_350px] gap-8">
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                        <TableRow>
                            <TableHead className="w-[120px]">Product</TableHead>
                            <TableHead>Details</TableHead>
                            <TableHead className="text-center">Quantity</TableHead>
                            <TableHead className="text-right">Price</TableHead>
                            <TableHead className="w-[40px]"></TableHead>
                        </TableRow>
                        </TableHeader>
                        <TableBody>
                        {cartItems.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell>
                                    <Image
                                    src={item.image}
                                    alt={item.name}
                                    width={100}
                                    height={100}
                                    className="rounded-md object-cover"
                                    data-ai-hint="product item"
                                    />
                                </TableCell>
                                <TableCell>
                                    <p className="font-semibold">{item.name}</p>
                                    <p className="text-sm text-muted-foreground">In Stock</p>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center justify-center gap-2">
                                        <Button variant="outline" size="icon" className="h-8 w-8"><Minus className="h-4 w-4" /></Button>
                                        <Input type="number" value={item.quantity} className="w-12 h-8 text-center" readOnly />
                                        <Button variant="outline" size="icon" className="h-8 w-8"><Plus className="h-4 w-4" /></Button>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right font-semibold">${(item.price * item.quantity).toFixed(2)}</TableCell>
                                <TableCell>
                                    <Button variant="ghost" size="icon"><Trash2 className="h-5 w-5 text-muted-foreground hover:text-destructive" /></Button>
                                </TableCell>
                            </TableRow>
                        ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Order Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Shipping</span>
                            <span>${shipping.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button asChild size="lg" className="w-full">
                            <Link href="/checkout">Proceed to Checkout</Link>
                        </Button>
                    </CardFooter>
                </Card>
                <Link href="/products" className="text-sm text-center block hover:underline">
                    &larr; Continue Shopping
                </Link>
            </div>
        </div>
    </div>
  )
}
