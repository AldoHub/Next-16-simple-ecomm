"use client"
import Stripe from 'stripe';
import React, { useEffect } from "react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import Image from 'next/image';

interface Props {
    products: Stripe.Product[];
}

export const Carousel = ({products}: Props) => {
    //console.log("props: ", products);
    const [currentIndex, setCurrentIndex] = React.useState(0);

    useEffect(() => {
       const interval =  setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % products.length);
        }, 3000)

        return () => clearInterval(interval);

    }, [products.length]);
 
    const currentProduct = products[currentIndex];
    console.log("currentProduct: ", currentProduct);
    const price = currentProduct.default_price as Stripe.Price;


    return (
       <Card className="relative overflow-hidden rounded-lg shadow-md border-gray-200 p-0">
        <div className="absolute h-full bg-black w-full top-0 left-0 z-10 opacity-70"></div>
        <div>
            {currentProduct.images && currentProduct.images.length > 0 && ( 
                <div className="relative h-80 w-full">
                    <Image src={currentProduct.images[0]} alt={currentProduct.name}  className="transition-opacity duration-500 ease-in-out" layout="fill" objectFit="cover"  />
                </div>
            )}
            <CardContent className="absolute inset-0 flex flex-col items-center justify-center text-white z-20">
                <CardTitle className="text-3xl font-bold text-white mb-2">{currentProduct.name}</CardTitle>
                {price && price.unit_amount && 
                    <p className="">
                        Price: ${(price.unit_amount / 100).toFixed(2)}
                    </p>
                }
            </CardContent>
        </div>
        
        
       </Card>
    )
}