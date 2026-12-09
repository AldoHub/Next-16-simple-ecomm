'use client'
import Stripe from 'stripe';
import { ProductCard } from './ProductCard';
import { useState } from 'react';

interface ProductsListProps {
    products: Stripe.Product[];
}

export const ProductsList = ({ products }: ProductsListProps) => {

    //filter products by term
    const [searchTerm, setSearchTerm] = useState<string>("");
    const filteredProducts = products.filter((product) =>{
        //product.name.toLowerCase().includes(searchTerm.toLowerCase())
        const term = searchTerm.toLowerCase();
        const name = product.name.toLowerCase().includes(term);
        const description = product.description ? product.description?.toLowerCase().includes(term) : false;
     
        return name || description;
    });


    return (
        <div className="">
            <div className="mb-4 mt-4 w-full">
                <input onChange={(e) => setSearchTerm(e.target.value)} defaultValue={searchTerm} type="text" placeholder="Search products..." className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 block w-full" />
            </div>

            <ul className="flex flex-wrap gap-4 w-full justify-center">
                {filteredProducts.map((product) => (
                    <li key={product.id} className="w-full sm:w-full md:w-1/3 lg:w-1/3 max-w-[480px]">
                        <ProductCard product={product} />
                    </li>
                ))}
            </ul>
        </div>
    )
}
