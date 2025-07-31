import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter
  } from "@/components/ui/card"
  import { Separator } from "@/components/ui/separator"
  import { Badge } from "@/components/ui/badge"
  import { Button } from "@/components/ui/button"
  import { orders as allOrders } from "@/lib/data"
  
  // Assuming a logged-in user with ID '1'
  const customerOrders = allOrders.filter(o => o.customerId === '1');
  
  export default function OrdersPage() {
    return (
      <div className="container mx-auto py-8 px-4 md:px-6">
        <h1 className="text-3xl font-bold mb-8 font-headline">My Orders</h1>
        <div className="space-y-6">
          {customerOrders.length > 0 ? (
            customerOrders.map((order) => (
              <Card key={order.id}>
                <CardHeader className="flex flex-row justify-between items-start">
                  <div>
                    <CardTitle>Order #{order.id}</CardTitle>
                    <CardDescription>Date: {new Date(order.date).toLocaleDateString()}</CardDescription>
                  </div>
                  <Badge variant="outline">{order.status}</Badge>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {order.items.map((item) => (
                      <li key={item.productId} className="flex justify-between">
                        <span>{item.productName} x {item.quantity}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                  <Separator className="my-4" />
                  <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>${order.total.toFixed(2)}</span>
                  </div>
                </CardContent>
                <CardFooter>
                    <Button variant="outline">View Details</Button>
                </CardFooter>
              </Card>
            ))
          ) : (
            <Card>
                <CardContent className="py-12 text-center">
                    <p className="text-muted-foreground">You haven't placed any orders yet.</p>
                </CardContent>
            </Card>
          )}
        </div>
      </div>
    )
  }
  