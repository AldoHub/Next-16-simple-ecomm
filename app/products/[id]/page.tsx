import { Suspense } from 'react'
import { connection } from 'next/server'
import { stripe } from '@/lib/stripe'
import { ProductDetails } from '../../components/ProductDetails'
import { Stripe } from 'stripe'


export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
   return (
    <>
      <Suspense fallback={"Loding product data..."}>
        <ProductLayout params={params} />
      </Suspense>
    </>
  )
}

export async function ProductLayout({ params }: { params: Promise<{ id: string }> }) {
    
  await connection();
  //get the product from stripe
  const _params = await params;
  //console.log("Product ID from URL params:", _params.id);
  const product = await stripe.products.retrieve(_params.id);
  const price = await stripe.prices.retrieve(product.default_price as string);
  

  return (
    <div>
        <ProductDetails product={JSON.stringify(product)} price={JSON.stringify(price)} />
    </div>
  );
}


