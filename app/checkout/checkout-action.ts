"use server"

import { CartItem } from "../store/CartStore";
import { stripe } from "@/lib/stripe";
import { redirect } from "next/navigation";

export const checkoutAction = async (formData: FormData) => { 
    const itemsString = formData.get("items") as string;
    const items = JSON.parse(itemsString);
    console.log(items);
    
    const lineItems = items.map((item: CartItem) => ({
        price_data: {
            currency: "usd",
            product_data: { name: item.name },
            unit_amount: item.price * 100
        },
        quantity: item.quantity
    }));

    const session = await stripe.checkout.sessions.create({
        allowed_payment_method_types: ["card"],
        line_items: lineItems,
        mode: "payment",
        success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success`,
        cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout`,
    })

    redirect(session.url!)

} 