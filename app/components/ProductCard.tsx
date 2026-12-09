import Stripe from 'stripe';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Image from 'next/image';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
    product: Stripe.Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
    const price = product.default_price as Stripe.Price;
   
    return (
        <Link href={`/products/${product.id}`} className="cursor-pointer">
            <Card>
                <div>
                    {product.images && product.images.length > 0 && ( 
                        <div className="relative h-80 w-full">
                            <Image src={product.images[0]} alt={product.name} layout="fill" objectFit="cover"  />
                        </div>
                    )}
                    <CardHeader className="mt-4">
                        <CardTitle className="text-lg font-bold">{product.name}</CardTitle>
                        <CardContent className="px-0 mb-4">
                            {product.description && <p className="text-sm text-gray-600">{product.description}</p>}
                            {price && price.unit_amount && 
                                <p className="mt-4 text-lg font-semibold">
                                    ${(price.unit_amount / 100).toFixed(2)}
                                </p>
                            }
                            <Button className="mt-4">View Details</Button>
                        </CardContent>
                    </CardHeader>
                </div>
            </Card>
       </Link>
    )
}
 