import { stripe } from "@/lib/stripe";
import { connection } from 'next/server'
import { Suspense } from "react";
import { ProductsList } from "../components/ProductsList";

export default async function ProductsPage(){
    return (
        <Suspense fallback={"Loding products data..."}>
            <h2 className="text-2xl font-bold mb-4 mt-4">Products</h2>
            <ProductsListLayout/>
        </Suspense>
    )
}

export async function ProductsListLayout() {
  await connection();
  //get the products from stripe
  const products = await stripe.products.list({
    expand: ["data.default_price"],
    limit: 5
  });  

  return (
    <div>
      <ProductsList products={products.data} />
    </div>
  );
}

{/*  0:50:00 */}