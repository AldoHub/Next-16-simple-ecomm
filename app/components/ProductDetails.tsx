'use client'

import { stripe } from '@/lib/stripe';
import Stripe from 'stripe';
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button';
import { useCartStore } from '../store/CartStore';


export const ProductDetails= ({ product, price }: { product: string; price: string }) => {
  //parse the product and price from string to object
  const parsedPrice = JSON.parse(price) as Stripe.Price; 
  const parsedProduct = JSON.parse(product) as Stripe.Product; 
  //use the store
  const { items, addItem, removeItem} = useCartStore();
  const cartItem = items.find((item) => item.productId === parsedProduct.id);
  const itemQuantity = cartItem ? cartItem.quantity : 0;
   
  const onAddItem = () => {
    addItem({
      productId: parsedProduct.id,
      name: parsedProduct.name, 
      price: parsedPrice.unit_amount ? parsedPrice.unit_amount / 100 : 0,
      quantity: 1,
      image: parsedProduct.images[0] || null,
    });
  }  

  const onRemoveItem = () => {
    removeItem(parsedProduct.id);
  }

  return (
         <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8 items-center">
             
                {parsedProduct.images && parsedProduct.images.length > 0 && ( 
                    <div className="relative h-96 w-full md:w-1/2 rounded-lg overflow-hidden">
                        <Image src={parsedProduct.images[0]} alt={parsedProduct.name} layout="fill" objectFit="cover" className="transition duration-300 hover:scale-105 border"  />
                    </div>
                )}
                <div>
                    <h1 className="text-3xl font-bold mb-4">{parsedProduct.name}</h1>
                    
                        {parsedProduct.description && <p className="text-gray-600">{parsedProduct.description}</p>}
                        {parsedPrice && parsedPrice.unit_amount && 
                            <p className="text-2xl font-bold mb-4 mt-4">
                                ${(parsedPrice.unit_amount / 100).toFixed(2)}
                            </p>
                        }
                        
                        <div className="">
                            <Button variant="outline" onClick={onRemoveItem}>
                                -
                            </Button>
                            <span className="mx-2">{itemQuantity}</span>
                            <Button variant="outline" onClick={onAddItem}>
                                +
                            </Button>
                        </div>
                </div>
               
        </div>
    )
}


