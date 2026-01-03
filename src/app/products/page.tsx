"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ArrowRight } from "lucide-react"

export default function ProductsPage() {
    return (
        <main className="min-h-screen bg-white">
            <div className="bg-[#0a2540] relative overflow-hidden pb-20">
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[white] to-transparent z-10"></div>
                <Navbar />
                <div className="relative z-10 mx-auto max-w-[1080px] px-6 pt-32 pb-20 lg:px-8">
                    <h1 className="text-5xl font-bold tracking-tight text-white mb-6">Products</h1>
                    <p className="text-xl text-[#adbdcc] max-w-2xl">
                        A fully integrated suite of financial products.
                    </p>
                </div>
            </div>

            <div className="mx-auto max-w-[1080px] px-6 py-20 lg:px-8">
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { title: "Payments", desc: "Online payments for global businesses." },
                        { title: "Checkout", desc: "Pre-built payment page for conversion." },
                        { title: "Elements", desc: "Customizable UI components." },
                        { title: "Radar", desc: "Fraud prevention and management." },
                        { title: "Billing", desc: "Subscription management and recurring billing." },
                        { title: "Connect", desc: "Payments for platforms and marketplaces." },
                        { title: "Payouts", desc: "Programmatic payouts." },
                        { title: "Issuing", desc: "Create and manage virtual and physical cards." },
                        { title: "Terminal", desc: "In-person payments." },
                    ].map((product) => (
                        <div key={product.title} className="group p-6 rounded-2xl border border-slate-200 hover:shadow-xl hover:border-slate-300 transition-all cursor-pointer">
                            <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#635bff] transition-colors flex items-center">
                                {product.title}
                                <ArrowRight className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </h3>
                            <p className="mt-2 text-slate-600 font-medium">{product.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </main>
    )
}
