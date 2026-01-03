"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"

const navLinks = [
    { name: "Products", href: "/products" },
    { name: "Solutions", href: "/solutions" },
    { name: "Developers", href: "/developers" },
    { name: "Resources", href: "/resources" },
    { name: "Pricing", href: "/pricing" },
]

export function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false)

    return (
        <header className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300">
            <div className="absolute inset-0 bg-transparent" />
            <div className="relative mx-auto max-w-[1080px] px-4 md:px-0">
                <div className="flex h-[60px] items-center justify-between">
                    <Link href="/" className="flex items-center space-x-2 font-bold text-white text-xl z-10">
                        STRIPE
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-[15px] font-medium text-white/90 hover:text-white transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden md:flex items-center space-x-4">
                        <Link href="/checkout" className="text-[15px] font-medium text-white/90 hover:text-white">
                            Checkout Demo
                        </Link>
                        <Link
                            href="/login"
                            className="rounded-full bg-white/20 px-4 py-1.5 text-[15px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/30"
                        >
                            Sign in
                        </Link>
                    </div>

                    <button
                        className="md:hidden text-white z-10"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <motion.div
                initial={false}
                animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                className="overflow-hidden bg-white px-4 md:hidden absolute top-0 left-0 right-0 pt-16"
            >
                <div className="flex flex-col space-y-4 pb-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-lg font-medium text-slate-900"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="h-px bg-slate-100" />
                    <Link href="/checkout" className="text-lg font-medium text-slate-900">
                        Checkout Demo
                    </Link>
                    <Link href="/login" className="text-lg font-medium text-slate-900">
                        Sign in
                    </Link>
                </div>
            </motion.div>
        </header>
    )
}
