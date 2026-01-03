import Link from "next/link"
import { Github, Twitter, Linkedin } from "lucide-react"

const footerNavigation = {
    products: [
        { name: "Atlas", href: "#" },
        { name: "Billing", href: "#" },
        { name: "Capital", href: "#" },
        { name: "Checkout", href: "#" },
        { name: "Climate", href: "#" },
    ],
    developers: [
        { name: "Documentation", href: "#" },
        { name: "API Reference", href: "#" },
        { name: "API Status", href: "#" },
    ],
    company: [
        { name: "About", href: "#" },
        { name: "Customers", href: "#" },
        { name: "Careers", href: "#" },
        { name: "Blog", href: "#" },
    ],
}

export function Footer() {
    return (
        <footer className="bg-slate-50" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">
                Footer
            </h2>
            <div className="mx-auto max-w-[1080px] px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-8">
                        <Link href="/" className="flex items-center space-x-2 font-bold text-slate-900 text-xl">
                            STRIPE
                        </Link>
                        <p className="text-sm leading-6 text-slate-600">
                            Making financial infrastructure for the internet.
                        </p>
                        <div className="flex space-x-6">
                            <Link href="#" className="text-slate-400 hover:text-slate-500">
                                <span className="sr-only">Twitter</span>
                                <Twitter className="h-6 w-6" aria-hidden="true" />
                            </Link>
                            <Link href="#" className="text-slate-400 hover:text-slate-500">
                                <span className="sr-only">GitHub</span>
                                <Github className="h-6 w-6" aria-hidden="true" />
                            </Link>
                            <Link href="#" className="text-slate-400 hover:text-slate-500">
                                <span className="sr-only">LinkedIn</span>
                                <Linkedin className="h-6 w-6" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                    <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-slate-900">Products</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    {footerNavigation.products.map((item) => (
                                        <li key={item.name}>
                                            <Link href={item.href} className="text-sm leading-6 text-slate-600 hover:text-slate-900">
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-slate-900">Developers</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    {footerNavigation.developers.map((item) => (
                                        <li key={item.name}>
                                            <Link href={item.href} className="text-sm leading-6 text-slate-600 hover:text-slate-900">
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-slate-900">Company</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    {footerNavigation.company.map((item) => (
                                        <li key={item.name}>
                                            <Link href={item.href} className="text-sm leading-6 text-slate-600 hover:text-slate-900">
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-16 border-t border-slate-900/10 pt-8 sm:mt-20 lg:mt-24">
                    <p className="text-xs leading-5 text-slate-500">
                        &copy; 2025 Stripe, Inc. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}
