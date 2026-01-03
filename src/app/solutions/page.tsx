"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function SolutionsPage() {
    return (
        <main className="min-h-screen bg-white">
            <div className="bg-[#0a2540] relative pb-20">
                <Navbar />
                <div className="relative z-10 mx-auto max-w-[1080px] px-6 pt-32 pb-20 lg:px-8">
                    <h1 className="text-5xl font-bold tracking-tight text-white mb-6">Solutions</h1>
                    <p className="text-xl text-[#adbdcc] max-w-2xl">
                        Solve complex payment problems with our integrated suite of products.
                    </p>
                </div>
            </div>
            <div className="py-32 text-center text-slate-500">
                <p>Detailed solutions content coming soon...</p>
            </div>
            <Footer />
        </main>
    )
}
