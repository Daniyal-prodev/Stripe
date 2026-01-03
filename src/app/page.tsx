"use client"

import { Navbar } from "@/components/navbar"
import { Features } from "@/components/features"
import { CodeSection } from "@/components/code-section"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Globe } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0a2540] text-white pt-32 pb-40 skew-y-[-6deg] origin-top-left -mt-24 h-[900px] lg:h-[800px]">
        {/* Gradient blobs */}
        <div className="absolute inset-0 skew-y-[6deg] origin-top-left z-0">
          <div className="absolute top-0 w-full h-full bg-[#0a2540]">
            <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#f63d68] mix-blend-screen filter blur-[100px] opacity-30 animate-blob" />
            <div className="absolute top-[20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[#7551e9] mix-blend-screen filter blur-[100px] opacity-30 animate-blob animation-delay-2000" />
            <div className="absolute bottom-[-10%] right-[20%] w-[60%] h-[60%] rounded-full bg-[#00d4ff] mix-blend-screen filter blur-[100px] opacity-30 animate-blob animation-delay-4000" />
            <div className="absolute inset-0 bg-[url('https://images.ctfassets.net/fzn2n1nzq965/2YO0u59ywP8A7c5q5d4k6I/4e96395b0b2e3532c184c8a5a4c9d7d1/stripe-pattern.png')] opacity-[0.05] rotate-[-10deg] scale-150"></div>
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[1080px] px-6 pt-20 skew-y-[6deg]">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium backdrop-blur-xl">
                <span className="flex h-2 w-2 rounded-full bg-[#00d4ff] mr-2"></span>
                New: Visual Studio Code extension
              </div>
              <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
                Financial infrastructure for the internet
              </h1>
              <p className="text-lg text-[#adbdcc] leading-relaxed max-w-lg">
                Millions of companies of all sizes—from startups to Fortune 500s—use Stripe’s software and APIs to accept payments, send payouts, and manage their businesses online.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="rounded-full bg-[#635bff] text-white hover:bg-[#7a73ff] font-semibold px-8">
                  <Link href="/register">Start now <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
                <Button asChild variant="ghost" size="lg" className="rounded-full text-white hover:bg-white/10 font-semibold px-8">
                  <Link href="/checkout">Contact sales <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </div>

            {/* 3D Phone Mockup */}
            <div className="hidden lg:block relative perspective-1000">
              <div className="relative w-[340px] h-[680px] bg-slate-900 rounded-[3rem] border-8 border-slate-800 shadow-2xl rotate-y-[-15deg] rotate-x-[10deg] transform hover:scale-105 transition-transform duration-500 overflow-hidden">
                {/* Inner Screen */}
                <div className="absolute inset-2 bg-white rounded-[2.5rem] overflow-hidden flex flex-col">
                  <div className="h-full w-full bg-slate-50 p-6 space-y-6">
                    <div className="flex justify-between items-center">
                      <div className="h-4 w-8 bg-slate-200 rounded"></div>
                      <div className="h-8 w-8 bg-slate-200 rounded-full"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm text-slate-500">Total balance</div>
                      <div className="text-4xl font-bold text-slate-900">$14,230.50</div>
                    </div>
                    <div className="h-40 bg-indigo-50 rounded-xl border border-indigo-100 flex items-end justify-between p-4 pb-0 overflow-hidden">
                      <div className="w-4 bg-indigo-500/20 h-10 rounded-t"></div>
                      <div className="w-4 bg-indigo-500/40 h-16 rounded-t"></div>
                      <div className="w-4 bg-indigo-500/30 h-12 rounded-t"></div>
                      <div className="w-4 bg-indigo-500/60 h-24 rounded-t"></div>
                      <div className="w-4 bg-indigo-500/50 h-20 rounded-t"></div>
                      <div className="w-4 bg-indigo-500 h-32 rounded-t"></div>
                      <div className="w-4 bg-indigo-500/40 h-14 rounded-t"></div>
                    </div>
                    <div className="space-y-4">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm border border-slate-100">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">$</div>
                            <div>
                              <div className="font-medium text-sm">Payment from cust...</div>
                              <div className="text-xs text-slate-400">Oct {24 - i}</div>
                            </div>
                          </div>
                          <div className="font-bold text-sm">+$129.00</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANAY LOGOS */}
      <div className="bg-white py-12 -mt-20 relative z-20">
        <div className="mx-auto max-w-[1080px] px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 items-center opacity-50 grayscale hover:grayscale-0 transition-all">
            {/* Placeholder logos */}
            <div className="flex justify-center"><div className="h-8 w-32 bg-slate-300 rounded animate-pulse"></div></div>
            <div className="flex justify-center"><div className="h-8 w-32 bg-slate-300 rounded animate-pulse"></div></div>
            <div className="flex justify-center"><div className="h-8 w-32 bg-slate-300 rounded animate-pulse"></div></div>
            <div className="flex justify-center"><div className="h-8 w-32 bg-slate-300 rounded animate-pulse"></div></div>
          </div>
        </div>
      </div>

      <div className="h-12 bg-white"></div>

      <Features />
      <CodeSection />

      {/* Global Scale Section */}
      <section className="bg-[#0a2540] py-24 sm:py-32 relative overflow-hidden text-white skew-y-[-3deg]">
        <div className="absolute inset-0 bg-[#0a2540] skew-y-[3deg] z-0"></div>

        <div className="relative z-10 mx-auto max-w-[1080px] px-4 md:px-0 skew-y-[3deg]">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-[#00d4ff] font-semibold mb-6">Global scale</h2>
              <h3 className="text-4xl font-bold mb-6 tracking-tight leading-tight">The backbone for internet business</h3>
              <p className="text-lg text-[#adbdcc] mb-8 leading-relaxed">
                For ambitious companies around the world, Stripe makes moving money as simple, borderless, and programmable as the rest of the internet.
              </p>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-3xl font-bold text-white mb-2">250M+</div>
                  <div className="text-sm text-[#adbdcc]">API requests per day, peaking at 13,000 requests a second.</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-2">99.99%</div>
                  <div className="text-sm text-[#adbdcc]">Historical uptime for Stripe services.</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-2">135+</div>
                  <div className="text-sm text-[#adbdcc]">Currencies and payment methods supported.</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-2">35+</div>
                  <div className="text-sm text-[#adbdcc]">Countries with local acquiring, optimizing acceptance rates.</div>
                </div>
              </div>
            </div>
            <div className="relative">
              {/* Abstract Globe Representation */}
              <div className="w-full aspect-square rounded-full bg-[#1a2d42] relative overflow-hidden opacity-50 border border-white/10">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#00d4ff]/20 to-transparent"></div>
                <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-[#00d4ff] rounded-full animate-ping"></div>
                <div className="absolute top-1/3 left-1/2 w-2 h-2 bg-[#635bff] rounded-full animate-ping animation-delay-2000"></div>
                <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-[#f63d68] rounded-full animate-ping animation-delay-4000"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 sm:py-32 bg-white skew-y-[-3deg]">
        <div className="mx-auto max-w-[1080px] px-4 md:px-0 skew-y-[3deg]">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">Ready to get started?</h2>
              <p className="text-lg text-slate-600 mb-8 max-w-lg">
                Explore Stripe Payments, or create an account instantly and start accepting payments. You can also contact us to design a custom package for your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group relative inline-flex items-center justify-center px-8 py-3 font-semibold text-white transition-all duration-200 bg-[#635bff] rounded-full hover:bg-[#7a73ff] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#635bff] hover:shadow-lg hover:-translate-y-0.5">
                  Start now
                  <svg className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <button className="group inline-flex items-center justify-center px-8 py-3 font-semibold text-[#635bff] transition-all duration-200 bg-transparent rounded-full hover:bg-[#635bff]/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#635bff]">
                  Contact sales
                  <svg className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col space-y-4">
                <div className="h-2 w-full bg-slate-100 rounded"></div>
                <div className="h-2 w-3/4 bg-slate-100 rounded"></div>
                <div className="h-2 w-5/6 bg-slate-100 rounded"></div>
              </div>
              <div className="flex flex-col space-y-4">
                <div className="h-2 w-full bg-slate-100 rounded"></div>
                <div className="h-2 w-full bg-slate-100 rounded"></div>
                <div className="h-2 w-2/3 bg-slate-100 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

    </main>
  )
}
