"use client"

import { Check } from "lucide-react"

export function CodeSection() {
    return (
        <section className="bg-white py-24 sm:py-32 relative overflow-hidden">
            <div className="mx-auto max-w-[1080px] px-4 md:px-0">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-[#635bff] font-semibold mb-6">Designed for developers</h2>
                        <h3 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">The world’s most powerful and easy-to-use APIs</h3>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            We agonize over the right abstractions so your teams don’t need to stitch together disparate systems or spend months integrating payments functionality.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-start">
                                <div className="h-6 w-6 rounded-full bg-[#00d4ff]/20 flex items-center justify-center mr-4 mt-1">
                                    <div className="h-2 w-2 rounded-full bg-[#00d4ff]"></div>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">Tools for every stack</h4>
                                    <p className="text-slate-600 mt-1">We rely on reliable client libraries and server SDKs for all major programming languages.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="h-6 w-6 rounded-full bg-[#00d4ff]/20 flex items-center justify-center mr-4 mt-1">
                                    <div className="h-2 w-2 rounded-full bg-[#00d4ff]"></div>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">Prebuilt integrations</h4>
                                    <p className="text-slate-600 mt-1">Use integrations for systems like Shopify, WooCommerce, NetSuite, and more.</p>
                                </div>
                            </div>
                        </div>

                        <button className="mt-8 text-[#635bff] font-bold hover:text-[#0a2540] flex items-center transition-colors">
                            Read the docs <span className="ml-2">→</span>
                        </button>
                    </div>

                    {/* Code Editor Mockup */}
                    <div className="relative rounded-lg bg-[#1a1b26] p-4 shadow-2xl font-mono text-sm overflow-hidden ring-1 ring-slate-900/5 rotate-1 hover:rotate-0 transition-transform duration-500">
                        <div className="flex text-xs space-x-4 text-slate-500 mb-4 border-b border-slate-700 pb-2">
                            <span className="text-blue-400">server.js</span>
                            <span>client.js</span>
                            <span>package.json</span>
                        </div>
                        <div className="space-y-1 text-gray-300">
                            <div><span className="text-purple-400">const</span> stripe = <span className="text-yellow-300">require</span>(<span className="text-green-300">&apos;stripe&apos;</span>)(<span className="text-green-300">&apos;sk_test_...&apos;</span>);</div>
                            <br />
                            <div><span className="text-purple-400">const</span> session = <span className="text-purple-400">await</span> stripe.checkout.sessions.<span className="text-blue-400">create</span>({'{'}</div>
                            <div className="pl-4">mode: <span className="text-green-300">&apos;subscription&apos;</span>,</div>
                            <div className="pl-4">line_items: [</div>
                            <div className="pl-8">{'{'}</div>
                            <div className="pl-12">price: <span className="text-green-300">&apos;price_12345&apos;</span>,</div>
                            <div className="pl-12">quantity: <span className="text-orange-400">1</span>,</div>
                            <div className="pl-8">{'}'}</div>
                            <div className="pl-4">],</div>
                            <div className="pl-4">success_url: <span className="text-green-300">&apos;https://example.com/success&apos;</span>,</div>
                            <div className="pl-4">cancel_url: <span className="text-green-300">&apos;https://example.com/cancel&apos;</span>,</div>
                            <div>{'}'});</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
