"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function LoginPage() {
    return (
        <div className="container relative h-screen flex-col items-center justify-center grid lg:max-w-none lg:grid-cols-2 lg:px-0">
            <div className="relative hidden h-full flex-col bg-muted p-10 text-white lg:flex dark:border-r">
                <div className="absolute inset-0 bg-[#0a2540]" />

                {/* Abstract Art */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#f63d68] mix-blend-screen filter blur-[100px] opacity-30 animate-blob" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#7551e9] mix-blend-screen filter blur-[100px] opacity-30 animate-blob animation-delay-2000" />

                    <div className="absolute inset-0 bg-[url('https://images.ctfassets.net/fzn2n1nzq965/2YO0u59ywP8A7c5q5d4k6I/4e96395b0b2e3532c184c8a5a4c9d7d1/stripe-pattern.png')] opacity-[0.05] rotate-[-10deg] scale-150"></div>
                </div>

                <div className="relative z-20 flex items-center text-lg font-medium">
                    <Link href="/" className="font-bold text-2xl">STRIPE</Link>
                </div>
                <div className="relative z-20 mt-auto">
                    <blockquote className="space-y-2">
                        <p className="text-lg">
                            &ldquo;Stripe has been an essential partner in our growth. Their infrastructure is reliable, scalable, and developer-friendly.&rdquo;
                        </p>
                        <footer className="text-sm">Sofia Davis, CTO at Acme Inc</footer>
                    </blockquote>
                </div>
            </div>
            <div className="lg:p-8">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
                    <div className="flex flex-col space-y-2 text-center">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Sign in to your account
                        </h1>
                        <p className="text-sm text-slate-500">
                            Enter your email below to sign in
                        </p>
                    </div>
                    <div className="grid gap-6">
                        <form>
                            <div className="grid gap-4">
                                <div className="grid gap-1">
                                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="email">
                                        Email
                                    </label>
                                    <input
                                        id="email"
                                        placeholder="name@example.com"
                                        type="email"
                                        autoCapitalize="none"
                                        autoComplete="email"
                                        autoCorrect="off"
                                        className="flex h-10 w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50"
                                    />
                                </div>
                                <div className="grid gap-1">
                                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="password">
                                        Password
                                    </label>
                                    <input
                                        id="password"
                                        type="password"
                                        className="flex h-10 w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50"
                                    />
                                </div>
                                <Button>
                                    Sign In with Email
                                </Button>
                            </div>
                        </form>
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-slate-200" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-white px-2 text-slate-500">
                                    Or continue with
                                </span>
                            </div>
                        </div>
                        <Button variant="outline" type="button">
                            Google
                        </Button>
                        <p className="px-8 text-center text-sm text-slate-500">
                            <Link href="/register" className="hover:text-slate-900 underline underline-offset-4">
                                Don&apos;t have an account? Sign up
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
