"use client"

import { useState } from "react"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { generateInvoice } from "@/lib/invoice-generator"

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
}

interface CustomerDetails {
  name: string
  email: string
  phone: string
  address: string
  city: string
  postalCode: string
}

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { state, clearCart } = useCart()
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)

  const handleInputChange = (field: keyof CustomerDetails, value: string) => {
    setCustomerDetails((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmitOrder = async () => {
    setIsProcessing(true)

    try {
      // Generate invoice
      const invoiceData = {
        invoiceNumber: `INV-${Date.now()}`,
        date: new Date().toLocaleDateString(),
        customer: customerDetails,
        items: state.items,
        subtotal: state.total,
        tax: state.total * 0.15, // 15% VAT
        total: state.total * 1.15,
      }

      const invoiceHtml = generateInvoice(invoiceData)

      // In a real app, you would send this to your backend
      console.log("[v0] Invoice generated:", invoiceHtml)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      setOrderComplete(true)
      clearCart()
    } catch (error) {
      console.error("[v0] Error processing order:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  const isFormValid = Object.values(customerDetails).every((value) => value.trim() !== "")

  if (orderComplete) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="glass-card max-w-md">
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-playfair text-2xl font-bold text-champagne-800 mb-2">Order Confirmed!</h3>
            <p className="text-champagne-600 mb-6">
              Your invoice has been sent to your email address. Please make payment using the banking details provided.
            </p>
            <Button onClick={onClose} className="bg-gradient-to-r from-blush-500 to-champagne-500 text-white">
              Continue Shopping
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass-card max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-playfair text-3xl text-champagne-800">Checkout</DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Customer Details Form */}
          <div className="space-y-6">
            <h3 className="font-semibold text-lg text-champagne-800">Customer Details</h3>

            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-champagne-700">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  value={customerDetails.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="glass-card border-champagne-200"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-champagne-700">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={customerDetails.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="glass-card border-champagne-200"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-champagne-700">
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  value={customerDetails.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="glass-card border-champagne-200"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <Label htmlFor="address" className="text-champagne-700">
                  Street Address *
                </Label>
                <Textarea
                  id="address"
                  value={customerDetails.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  className="glass-card border-champagne-200"
                  placeholder="Enter your street address"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city" className="text-champagne-700">
                    City *
                  </Label>
                  <Input
                    id="city"
                    value={customerDetails.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    className="glass-card border-champagne-200"
                    placeholder="City"
                  />
                </div>
                <div>
                  <Label htmlFor="postalCode" className="text-champagne-700">
                    Postal Code *
                  </Label>
                  <Input
                    id="postalCode"
                    value={customerDetails.postalCode}
                    onChange={(e) => handleInputChange("postalCode", e.target.value)}
                    className="glass-card border-champagne-200"
                    placeholder="Postal Code"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <h3 className="font-semibold text-lg text-champagne-800 mb-4">Order Summary</h3>

            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {state.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-champagne-800">{item.name}</p>
                        <p className="text-sm text-champagne-600">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-medium text-champagne-800">R{(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}

                  <Separator className="bg-champagne-200" />

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-champagne-600">Subtotal:</span>
                      <span className="text-champagne-800">R{state.total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-champagne-600">VAT (15%):</span>
                      <span className="text-champagne-800">R{(state.total * 0.15).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                      <span className="text-champagne-800">Total:</span>
                      <span className="text-champagne-800">R{(state.total * 1.15).toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-champagne-50 rounded-lg">
                  <h4 className="font-semibold text-champagne-800 mb-2">Payment Instructions</h4>
                  <div className="text-sm text-champagne-600 space-y-1">
                    <p>
                      <strong>Bank:</strong> Nedbank
                    </p>
                    <p>
                      <strong>Account:</strong> At The Business Clinic Pty Ltd
                    </p>
                    <p>
                      <strong>Account No:</strong> 1288536437
                    </p>
                    <p>
                      <strong>Branch Code:</strong> 198765
                    </p>
                  </div>
                </div>

                <Button
                  onClick={handleSubmitOrder}
                  disabled={!isFormValid || isProcessing}
                  className="w-full mt-6 bg-gradient-to-r from-blush-500 to-champagne-500 hover:from-blush-600 hover:to-champagne-600 text-white font-medium py-3"
                >
                  {isProcessing ? "Processing Order..." : "Place Order & Generate Invoice"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
