"use client"

import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"

interface CartSidebarProps {
  isOpen: boolean
  onClose: () => void
  onCheckout: () => void
}

export function CartSidebar({ isOpen, onClose, onCheckout }: CartSidebarProps) {
  const { state, updateQuantity, removeItem } = useCart()

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg glass-card border-champagne-200/20 p-0 flex flex-col">
        <SheetHeader className="p-6 border-b border-champagne-200/20">
          <SheetTitle className="font-playfair text-2xl text-champagne-700">Your Cart</SheetTitle>
        </SheetHeader>

        <div className="flex-1 flex flex-col overflow-hidden">
          {state.items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center px-6 text-center">
              <div>
                <ShoppingBag className="h-16 w-16 text-champagne-300 mx-auto mb-4" />
                <p className="text-champagne-600 mb-2">Your cart is empty</p>
                <p className="text-sm text-champagne-500 mb-6">
                  Start exploring our catalogue and add some beautiful items!
                </p>
                <Link href="/merchandise">
                  <Button
                    onClick={onClose}
                    className="bg-gradient-to-r from-blush-500 to-champagne-500 hover:from-blush-600 hover:to-champagne-600 text-white rounded-xl px-6 py-2"
                  >
                    Browse Products
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                <AnimatePresence>
                  {state.items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.2 }}
                      className="glass-card p-4 rounded-xl shadow-sm"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden shadow-sm">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1">
                          <h4 className="font-medium text-champagne-800">{item.name}</h4>
                          <p className="text-sm text-champagne-600">R{item.price.toFixed(2)}</p>
                          {item.itemCode && (
                            <p className="text-xs text-champagne-500">Code: {item.itemCode}</p>
                          )}
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="h-8 w-8 glass-card hover:glass-card-hover"
                          >
                            <Minus className="h-4 w-4" />
                          </Button>

                          <span className="w-8 text-center font-medium text-champagne-800">
                            {item.quantity}
                          </span>

                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="h-8 w-8 glass-card hover:glass-card-hover"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeItem(item.id)}
                            className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Footer */}
              <div className="border-t border-champagne-200/20 p-6 space-y-4 bg-white/30 backdrop-blur-lg">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-medium text-champagne-800">Total:</span>
                  <span className="text-xl font-bold text-champagne-700">
                    R{state.total.toFixed(2)}
                  </span>
                </div>

                <Button
                  onClick={onCheckout}
                  className="w-full bg-gradient-to-r from-blush-500 to-champagne-500 hover:from-blush-600 hover:to-champagne-600 text-white font-medium py-3 rounded-xl transition-all duration-300"
                >
                  Proceed to Checkout
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
