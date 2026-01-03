"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { usePayments } from "@/context/payment-context"
import { Button } from "@/components/ui/button"
import { Loader2, CheckCircle2 } from "lucide-react"

export default function CheckoutPage() {
    const router = useRouter()
    const { addPayment } = usePayments()
    const [isLoading, setIsLoading] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)
    const [amount, setAmount] = useState("129.00")

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 2000))

        const newPayment = {
            id: `pi_3M${Math.random().toString(36).substring(7)}`,
            amount: amount,
            status: "Succeeded" as const,
            email: "demo_user@example.com",
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        }

        addPayment(newPayment)
        setIsLoading(false)
        setIsSuccess(true)

        // Redirect after showing success
        setTimeout(() => {
            router.push("/dashboard/payments")
        }, 2000)
    }

    if (isSuccess) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center space-y-4">
                    <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
                    <h1 className="text-2xl font-bold text-slate-900">Payment Successful!</h1>
                    <p className="text-slate-600">Redirecting to dashboard...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-white md:bg-slate-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-xl shadow-xl overflow-hidden border border-slate-100">
                <div className="bg-[#635bff] p-6 text-white text-center">
                    <h2 className="text-xl font-bold">Acme Inc.</h2>
                    <div className="text-3xl font-bold mt-2">${amount}</div>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Email</label>
                        <input
                            type="email"
                            defaultValue="demo_user@example.com"
                            className="w-full h-10 px-3 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Card Information</label>
                        <div className="border border-slate-300 rounded-md overflow-hidden">
                            <input
                                type="text"
                                placeholder="1234 1234 1234 1234"
                                className="w-full h-10 px-3 border-b border-slate-300 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#635bff]"
                            />
                            <div className="flex">
                                <input
                                    type="text"
                                    placeholder="MM / YY"
                                    className="w-1/2 h-10 px-3 border-r border-slate-300 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#635bff]"
                                />
                                <input
                                    type="text"
                                    placeholder="CVC"
                                    className="w-1/2 h-10 px-3 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#635bff]"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Cardholder Name</label>
                        <input
                            type="text"
                            defaultValue="Jenny Rosen"
                            className="w-full h-10 px-3 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent"
                        />
                    </div>

                    <Button className="w-full h-11 text-base" disabled={isLoading}>
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Processing...
                            </>
                        ) : (
                            `Pay $${amount}`
                        )}
                    </Button>

                    <div className="text-center text-xs text-slate-400">
                        <p>Powered by <span className="font-bold">Stripe</span></p>
                    </div>
                </form>
            </div>
        </div>
    )
}
