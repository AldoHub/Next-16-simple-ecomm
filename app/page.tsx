import { Suspense } from 'react'
import { stripe } from "@/lib/stripe";
import { connection } from 'next/server'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'

import { Carousel } from './components/Carousel'

export default function Home() {
  return (
    <>
      <Suspense fallback={"Loding products data..."}>
        <HomeLayout />
      </Suspense>
    </>
  )
}

export async function HomeLayout() {
  await connection();
  //get the products from stripe
  const products = await stripe.products.list({
    expand: ["data.default_price"],
    limit: 5
  });  

  const bannerImage = products.data[1].images[0];
  
  //console.log(products)
  return (
    <div>
      <section className="rounded py-8 sm:py-12" >
        <div className="mx-auto flex items-center justify-between gap-8 px-8 sm:px-16">
          <div className="max-w-md space-y-4">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Welcome to Nextjs Ecomm</h2>
            <p className="text-neutral-600">Browse through the products we have for you!</p>
            <Button variant="default" className="inline-flex items-center justify-center rounded-full px-6 py-3 bg-black mx-auto">
              <Link href="/products">View Products</Link>
            </Button>
          </div>
          <Image src={bannerImage} alt="Banner Image" width={450} height={450} className="rounded" />
        </div>
      </section>
      <section className="py-8">
        <Carousel products={products.data} />
      </section>
    </div>
  );
}


