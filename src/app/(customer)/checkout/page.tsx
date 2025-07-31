import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import Link from 'next/link'

const cartItems = [
    { id: 1, name: "Elegant Leather Wallet", price: 49.99, quantity: 1 },
    { id: 2, name: "Wireless Bluetooth Headphones", price: 129.99, quantity: 1 },
]
const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
const total = subtotal + 5.00 // with shipping

export default function CheckoutPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
        <div className="flex items-center mb-4">
            <Link href="/cart" className="text-sm text-muted-foreground hover:underline">
            &larr; Back to Cart
            </Link>
        </div>
        <h1 className="text-3xl font-bold mb-8 font-headline">Checkout</h1>
        <div className="grid md:grid-cols-[1fr_400px] gap-8">
            <Card>
                <CardHeader>
                    <CardTitle>Shipping Address</CardTitle>
                    <CardDescription>Enter your shipping details below.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="first-name">First Name</Label>
                            <Input id="first-name" placeholder="John" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="last-name">Last Name</Label>
                            <Input id="last-name" placeholder="Doe" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="address1">Address Line 1</Label>
                        <Input id="address1" placeholder="123 Main St" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="address2">Address Line 2 (Optional)</Label>
                        <Input id="address2" placeholder="Apt 4B" />
                    </div>
                    <div className="grid grid-cols-[2fr_1fr_1fr] gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="city">City</Label>
                            <Input id="city" placeholder="Anytown" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="state">State</Label>
                            <Input id="state" placeholder="CA" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="zip">ZIP Code</Label>
                            <Input id="zip" placeholder="12345" />
                        </div>
                    </div>
                    <div className="space-y-2">
                            <Label htmlFor="country">Country</Label>
                            <Input id="country" placeholder="USA" />
                    </div>
                    <div className="space-y-2">
                            <Label htmlFor="phone">Phone</Label>
                            <Input id="phone" type="tel" placeholder="(555) 555-5555" />
                    </div>
                </CardContent>
            </Card>
            <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Order Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {cartItems.map(item => (
                            <div key={item.id} className="flex justify-between items-center">
                                <span className="text-muted-foreground">{item.name} x{item.quantity}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                        <Separator />
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-muted-foreground">Shipping</span>
                            <span>$5.00</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button size="lg" className="w-full">
                            Place Order
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    </div>
  )
}
