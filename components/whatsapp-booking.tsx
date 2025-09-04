"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { MessageCircle, User, Phone, MapPin } from "lucide-react"

interface Product {
  id: number
  name: string
  price: number
  originalPrice: number
  category: string
  image: string
  sizes?: string[]
  colors?: string[]
}

interface BookingFormProps {
  product: Product
  onClose?: () => void
}

export function WhatsAppBookingForm({ product, onClose }: BookingFormProps) {
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    address: "",
    size: "",
    color: "",
    quantity: "1",
    notes: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleWhatsAppBooking = () => {
    if (!formData.customerName || !formData.phone) {
      alert("Please fill in your name and phone number")
      return
    }

    const orderDetails = `
🛍️ *New Order from Lifestyle*

📦 *Product Details:*
• Product: ${product.name}
• Category: ${product.category}
• Price: ₹${product.price}
${product.originalPrice > product.price ? `• Original Price: ₹${product.originalPrice} (${Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF)` : ""}

👤 *Customer Details:*
• Name: ${formData.customerName}
• Phone: ${formData.phone}
${formData.address ? `• Address: ${formData.address}` : ""}

🎯 *Order Specifications:*
• Quantity: ${formData.quantity}
${formData.size ? `• Size: ${formData.size}` : ""}
${formData.color ? `• Color: ${formData.color}` : ""}
${formData.notes ? `• Special Notes: ${formData.notes}` : ""}

💰 *Total Amount: ₹${product.price * Number.parseInt(formData.quantity)}*

Please confirm this order and let me know the delivery details. Thank you!
    `.trim()

    const phoneNumber = "918969575765" // Replace with actual WhatsApp business number
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(orderDetails)}`

    window.open(whatsappUrl, "_blank")
    onClose?.()
  }

  return (
    <div className="space-y-6">
      {/* Product Summary */}
      <div className="flex items-center space-x-3 p-4 bg-muted/50 rounded-lg border">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-16 h-16 object-cover rounded-md"
        />
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm truncate">{product.name}</h4>
          <div className="flex items-center space-x-2 mt-1">
            <span className="font-bold text-primary">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-muted-foreground line-through">₹{product.originalPrice}</span>
            )}
          </div>
          <Badge variant="secondary" className="text-xs mt-1">
            {product.category}
          </Badge>
        </div>
      </div>

      {/* Customer Information */}
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="customerName" className="flex items-center space-x-1 text-sm font-medium">
            <User className="w-4 h-4" />
            <span>Full Name *</span>
          </Label>
          <Input
            id="customerName"
            value={formData.customerName}
            onChange={(e) => handleInputChange("customerName", e.target.value)}
            placeholder="Enter your full name"
            className="h-10"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="flex items-center space-x-1 text-sm font-medium">
            <Phone className="w-4 h-4" />
            <span>Phone Number *</span>
          </Label>
          <Input
            id="phone"
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
            placeholder="+91 89695 75765"
            className="h-10"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="address" className="flex items-center space-x-1 text-sm font-medium">
            <MapPin className="w-4 h-4" />
            <span>Delivery Address</span>
          </Label>
          <Textarea
            id="address"
            value={formData.address}
            onChange={(e) => handleInputChange("address", e.target.value)}
            placeholder="Enter your complete address"
            rows={3}
            className="resize-none"
          />
        </div>
      </div>

      {/* Product Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {product.sizes && product.sizes.length > 0 && (
          <div className="space-y-2">
            <Label htmlFor="size" className="text-sm font-medium">
              Size
            </Label>
            <Select value={formData.size} onValueChange={(value) => handleInputChange("size", value)}>
              <SelectTrigger className="h-10">
                <SelectValue placeholder="Select size" />
              </SelectTrigger>
              <SelectContent>
                {product.sizes.map((size) => (
                  <SelectItem key={size} value={size}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {product.colors && product.colors.length > 0 && (
          <div className="space-y-2">
            <Label htmlFor="color" className="text-sm font-medium">
              Color
            </Label>
            <Select value={formData.color} onValueChange={(value) => handleInputChange("color", value)}>
              <SelectTrigger className="h-10">
                <SelectValue placeholder="Select color" />
              </SelectTrigger>
              <SelectContent>
                {product.colors.map((color) => (
                  <SelectItem key={color} value={color}>
                    {color}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="quantity" className="text-sm font-medium">
            Quantity
          </Label>
          <Select value={formData.quantity} onValueChange={(value) => handleInputChange("quantity", value)}>
            <SelectTrigger className="h-10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5].map((num) => (
                <SelectItem key={num} value={num.toString()}>
                  {num}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Special Notes */}
      <div className="space-y-2">
        <Label htmlFor="notes" className="text-sm font-medium">
          Special Notes (Optional)
        </Label>
        <Textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => handleInputChange("notes", e.target.value)}
          placeholder="Any special requirements or notes..."
          rows={2}
          className="resize-none"
        />
      </div>

      {/* Total */}
      <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
        <div className="flex justify-between items-center">
          <span className="font-semibold text-foreground">Total Amount:</span>
          <span className="text-2xl font-bold text-primary">
            ₹{product.price * Number.parseInt(formData.quantity || "1")}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button onClick={handleWhatsAppBooking} className="flex-1 bg-green-600 hover:bg-green-700 text-white h-11">
          <MessageCircle className="w-4 h-4 mr-2" />
          Send to WhatsApp
        </Button>
        {onClose && (
          <Button variant="outline" onClick={onClose} className="h-11 bg-transparent">
            Cancel
          </Button>
        )}
      </div>
    </div>
  )
}

export function QuickWhatsAppBooking({ productName }: { productName: string }) {
  const handleQuickWhatsApp = () => {
    const message = `Hi! I'm interested in the ${productName}. Can you please provide more details about pricing, availability, and sizes?`
    const phoneNumber = "918969575765"
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <Button onClick={handleQuickWhatsApp} className="w-full bg-green-600 hover:bg-green-700 text-white">
      <MessageCircle className="w-4 h-4 mr-2" />
      Quick WhatsApp Inquiry
    </Button>
  )
}

export function WhatsAppBookingDialog({ product, children }: { product: Product; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-lg w-[95vw] max-h-[90vh] overflow-y-auto p-0 gap-0">
        <DialogHeader className="p-6 pb-4">
          <DialogTitle className="text-xl font-semibold">Book {product.name}</DialogTitle>
        </DialogHeader>
        <div className="px-6 pb-6">
          <WhatsAppBookingForm product={product} onClose={() => setOpen(false)} />
        </div>
      </DialogContent>
    </Dialog>
  )
}
