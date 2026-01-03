"use client"

import { Check } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

const tiers = [
    {
        name: "Integrated",
        id: "tier-integrated",
        href: "/register",
        priceMonthly: "2.9% + 30¢",
        description: "Per successful card charge.",
        features: [
            "Access to all payments features",
            "No setup fees, monthly fees, or hidden fees",
            "Real-time fee reporting",
            "24×7 phone, chat, and email support",
        ],
        highlight: false,
    },
    {
        name: "Customized",
        id: "tier-customized",
        href: "#",
        priceMonthly: "Contact sales",
        description: "Design a custom package for your business.",
        features: [
            "Everything in Integrated",
            "Volume discounts",
            "Country-specific rates",
            "Multi-product discounts",
            "Interchange pricing",
        ],
        highlight: true,
    },
]

export default function PricingPage() {
    return (
        <main className="min-h-screen bg-slate-50">
            <div className="bg-[#0a2540] relative overflow-hidden pb-32">
                {/* Background nuances */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#f63d68] mix-blend-screen filter blur-[100px] opacity-20 animate-blob" />
                    <div className="absolute top-[20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[#7551e9] mix-blend-screen filter blur-[100px] opacity-20 animate-blob animation-delay-2000" />
                    <div className="absolute inset-0 bg-[url('https://images.ctfassets.net/fzn2n1nzq965/2YO0u59ywP8A7c5q5d4k6I/4e96395b0b2e3532c184c8a5a4c9d7d1/stripe-pattern.png')] opacity-[0.05] rotate-[-10deg] scale-150"></div>
                </div>

                <Navbar />

                <div className="relative z-10 mx-auto max-w-[1080px] px-6 pt-32 text-center lg:px-8">
                    <div className="mx-auto max-w-2xl">
                        <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
                            Flexible pricing
                        </h2>
                        <p className="mt-6 text-lg leading-8 text-[#adbdcc]">
                            Always know what you pay. No setup fees, monthly fees, or hidden fees.
                        </p>
                    </div>
                </div>
            </div>

            <div className="relative z-20 mx-auto mt-[-6rem] max-w-[1080px] px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    {tiers.map((tier) => (
                        <div
                            key={tier.id}
                            className={`flex flex-col justify-between rounded-3xl p-8 ring-1 xl:p-10 ${tier.highlight
                                    ? "bg-[#0a2540] text-white ring-gray-800"
                                    : "bg-white text-gray-900 ring-gray-200 shadow-xl"
                                }`}
                        >
                            <div>
                                <div className="flex items-center justify-between gap-x-4">
                                    <h3
                                        id={tier.id}
                                        className={`text-lg font-semibold leading-8 ${tier.highlight ? "text-white" : "text-[#635bff]"
                                            }`}
                                    >
                                        {tier.name}
                                    </h3>
                                </div>
                                <p className="mt-4 flex items-baseline gap-x-1">
                                    <span className="text-4xl font-bold tracking-tight">{tier.priceMonthly}</span>
                                </p>
                                <p className={`mt-6 text-base leading-7 ${tier.highlight ? "text-gray-300" : "text-gray-600"}`}>
                                    {tier.description}
                                </p>
                                <ul
                                    role="list"
                                    className={`mt-8 space-y-3 text-sm leading-6 ${tier.highlight ? "text-gray-300" : "text-gray-600"
                                        }`}
                                >
                                    {tier.features.map((feature) => (
                                        <li key={feature} className="flex gap-x-3">
                                            <Check className={`h-6 w-5 flex-none ${tier.highlight ? "text-[#00d4ff]" : "text-[#635bff]"}`} aria-hidden="true" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <Button
                                asChild
                                className={`mt-8 w-full ${tier.highlight ? "bg-[#00d4ff] text-[#0a2540] hover:bg-[#00d4ff]/90" : ""}`}
                            >
                                <a href={tier.href} aria-describedby={tier.id}>
                                    {tier.highlight ? "Contact sales" : "Start now"}
                                </a>
                            </Button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="py-24"></div>

            <Footer />
        </main>
    )
}
