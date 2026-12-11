"use client";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useCartStore } from '../store/CartStore';
import { checkoutAction } from "./checkout-action";

export default function CheckoutPage(){

    const { items, addItem, removeItem, clearCart } = useCartStore();
    const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);


    if (items.length === 0) {
        return <div>Your cart is empty.</div>
    }

    return (
        <div>
            <h1>Checkout</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul>
                        {items.map((item) => (
                            <li key={item.productId}>
                                <div className="flex items-center gap-4">
                                    <Image src={item.image} alt={item.name} width={80} height={80} />
                                    {item.name} - ${item.price.toFixed(2)} x {item.quantity}
                                </div>
                                <div>
                                            
                                    <Button variant="outline" onClick={() => removeItem(item.productId)}>
                                        -
                                    </Button>
                                    <span className="mx-2">{item.quantity}</span>
                                    <Button variant="outline" onClick={() => addItem({ ...item, quantity: 1 })}>
                                        +
                                    </Button>
                                
                                </div>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-4 border-t pt-2 text-lg font-semibold">
                        <p>Total: ${total.toFixed(2)}</p>
                    </div>
                </CardContent>
            </Card>

            <form action={checkoutAction}>
                <input type="hidden" name="items" value={JSON.stringify(items)} />
                <Button variant="default" type="submit" className="w-full" >
                    Proceed to Payment
                </Button>
                <Button onClick={() => { clearCart(); }} variant="destructive" type="submit" className="w-full mt-2" >
                    Clear Cart
                </Button>
            </form>
           
        </div>
    )
}

