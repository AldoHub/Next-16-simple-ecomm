'use client';
import React, { useEffect } from "react";
import Link from "next/link";
import { ShoppingCartIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useCartStore } from "../store/CartStore";
import { Button } from "@/components/ui/button";

export const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const { items } = useCartStore();
    const cartItemsCount = items.reduce((total, item) => total + item.quantity, 0);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsMenuOpen(false);
            }
        };  

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <nav className="sticky top-0 z-50 bg-white shadow">
            <div className="container mx-auto flex items-center justify-between px-4 py-4">
                <Link href="/" className="hover:text-blue-600 text-2xl font-bold">Next Ecomm</Link>
                <div className="hidden md:flex space-x-6">
                    <Link href="/" className="hover:text-blue-600 text-lg font-bold">Home</Link>
                    <Link href="/products" className="hover:text-blue-600 text-lg font-bold">Products</Link>
                    <Link href="/checkout" className="hover:text-blue-600 text-lg font-bold">Checkout</Link>
                </div>
                <div className="flex items-center space-x-4">
                    <Link href="/checkout" className="relative">
                        <ShoppingCartIcon className="h-6 w-6" />
                        {cartItemsCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                {cartItemsCount}
                            </span>
                        )}
                    </Link>
                    <Button variant="ghost" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                       {isMenuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
                    </Button>
                </div>
               
            </div>
             {isMenuOpen && (
                    <nav className="md:hidden bg-white shadow-md">
                        <div className="flex flex-col p-4 space-y-2">
                            <Link href="/" className="hover:text-blue-600 text-lg font-bold">Home</Link>
                            <Link href="/products" className="hover:text-blue-600 text-lg font-bold">Products</Link>
                            <Link href="/checkout" className="hover:text-blue-600 text-lg font-bold">Checkout</Link>
                        </div>
                    </nav>
                )}
        </nav>
    )
}