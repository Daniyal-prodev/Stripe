import { Code, Globe, Shield, Zap } from "lucide-react"

const features = [
    {
        name: "Global scale",
        description:
            "Accept payments from anywhere in the world. Stripe handles currency conversion and local payment methods automatically.",
        icon: Globe,
    },
    {
        name: "Fast integrations",
        description:
            "Launch your product faster with our robust APIs and easy-to-use libraries for every stack.",
        icon: Code,
    },
    {
        name: "Fraud protection",
        description:
            "Detect and block fraud in real-time with Radar, our machine learning-based fraud protection system.",
        icon: Shield,
    },
    {
        name: "Instant payouts",
        description:
            "Access your funds quickly with Instant Payouts. No more waiting days for your money.",
        icon: Zap,
    },
]

export function Features() {
    return (
        <section className="bg-slate-50 py-24 sm:py-32">
            <div className="mx-auto max-w-[1080px] px-4 md:px-0">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-base font-semibold leading-7 text-[#635bff]">Unified platform</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        A fully integrated suite of payments products
                    </p>
                    <p className="mt-6 text-lg leading-8 text-slate-600">
                        We bring together everything that’s required to build websites and apps that accept payments and send payouts globally. Stripe’s products power payments for online and in-person retailers, subscriptions businesses, software platforms and marketplaces, and everything in between.
                    </p>
                </div>

                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
                        {features.map((feature) => (
                            <div key={feature.name} className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                                    <feature.icon className="h-5 w-5 flex-none text-[#635bff]" aria-hidden="true" />
                                    {feature.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                    <p className="flex-auto">{feature.description}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    )
}
