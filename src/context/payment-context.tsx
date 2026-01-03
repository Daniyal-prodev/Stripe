"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

export type PaymentStatus = "Succeeded" | "Failed" | "Processing" | "Refunded"

export interface Payment {
    id: string
    amount: string
    status: PaymentStatus
    email: string
    date: string
}

interface PaymentContextType {
    payments: Payment[]
    addPayment: (payment: Payment) => void
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined)

export function PaymentProvider({ children }: { children: React.ReactNode }) {
    const [payments, setPayments] = useState<Payment[]>([])

    // Initialize with some dummy data
    useEffect(() => {
        const initialData: Payment[] = Array.from({ length: 15 }).map((_, i) => ({
            id: `pi_3M${Math.random().toString(36).substring(7)}`,
            amount: (Math.random() * 1000).toFixed(2),
            status: (Math.random() > 0.1 ? "Succeeded" : "Failed") as PaymentStatus,
            email: `customer_${i}@example.com`,
            date: `Nov ${i + 1}, 2024`,
        })).reverse()
        setPayments(initialData)
    }, [])

    const addPayment = (payment: Payment) => {
        setPayments((prev) => [payment, ...prev])
    }

    return (
        <PaymentContext.Provider value={{ payments, addPayment }}>
            {children}
        </PaymentContext.Provider>
    )
}

export function usePayments() {
    const context = useContext(PaymentContext)
    if (context === undefined) {
        throw new Error("usePayments must be used within a PaymentProvider")
    }
    return context
}
