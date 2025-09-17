"use client"
import React, { useContext, useState } from 'react'
import logo from '../../../../public/images/freshcart-logo.svg'
import  Image  from 'next/image';
import  Link  from 'next/link';
import { signOut, useSession } from "next-auth/react"
import { CartContext } from '@/context/CartContext';

export default function Navbar() {
    const context = useContext(CartContext)
        
    if(!context) throw new Error("Not Exist")
    
    const {numberOfCartItem} = context
    
    const { data: session} = useSession()
    const [isOpen, setIsOpen] = useState(false);

    function logOut() {
        signOut({callbackUrl : "/login"})
    }

  return <>
    <nav>
        <div className="container w-[90%] mx-auto flex justify-between items-center py-4 gap-5">

            {/* left logo */}
            <div className="left w-2/6 flex justify-start">
                <ul>
                <li><Link href="/"><Image src={logo} alt="Logo"/></Link></li> 
                </ul>
            </div>

            {/* menu button + middle + right */}
            <div className="w-5/6 flex justify-end relative">
                <button
                suppressHydrationWarning
                className="xl:hidden text-2xl"
                onClick={() => setIsOpen(!isOpen)}
                >
                <i className="fa-solid fa-bars"></i>
                </button>

                <div
                className={`${
                    isOpen ? "block" : "hidden"
                } absolute top-16 left-0 w-full bg-white shadow-lg p-5 z-50
                    xl:static xl:flex xl:items-center xl:w-full xl:bg-transparent xl:shadow-none`}
                >
                <div className="middle flex justify-center mb-4 xl:mb-0">
                    <ul className="w-full flex flex-col gap-4 xl:flex-row xl:gap-7">
                    <li><Link href="/">Home</Link></li>
                    {session && <li><Link href="/cart">Cart</Link></li>}
                    {session && <li><Link href="/wishlist">Wish list</Link></li>}
                    <li><Link href="/products">Products</Link></li>
                    <li><Link href="/categories">Categories</Link></li>
                    <li><Link href="/brands">Brands</Link></li>
                    </ul>
                </div>

                <div className="right flex justify-end flex-1">
                    <ul className="flex flex-col gap-3 text-xl xl:flex-row xl:items-center xl:gap-5">
                    {!session ? (
                        <>
                        <li><Link href="/register">Register</Link></li>
                        <li><Link href="/login">Login</Link></li>
                        </>
                    ) : (
                        <div className="flex gap-5">
                        <li>
                            <Link className="relative" href="/cart">
                            <i className="fa-solid fa-cart-shopping text-2xl text-gray-600">
                                {numberOfCartItem > 0 ? (
                                <span className="absolute size-5 top-[-10px] end-[-10px] bg-green-400 text-white text-xs rounded-full flex items-center justify-center">
                                    {numberOfCartItem}
                                </span>
                                ) : (
                                <span className="absolute size-5 top-[-10px] end-[-10px] bg-green-400 text-white text-xs rounded-full flex items-center justify-center">
                                    0
                                </span>
                                )}
                            </i>
                            </Link>
                        </li>
                        <li>
                            <span className="cursor-pointer" onClick={logOut}>Signout</span>
                        </li>
                        </div>
                    )}
                    </ul>
                </div>
                </div>
            </div>

            </div>



    </nav>
  
  
  </>
}
