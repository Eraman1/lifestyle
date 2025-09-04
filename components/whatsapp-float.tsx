"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageCircle, X, Phone, Clock, MapPin } from "lucide-react"

export function WhatsAppFloatingButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleDirectWhatsApp = () => {
    const message =
      "Hi! I'm interested in your men's fashion collection. Can you help me with product information and pricing?"
    const phoneNumber = "918969575765"
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  const handleCatalogRequest = () => {
    const message =
      "Hi! Can you please share your complete product catalog with prices? I'm looking for men's clothing."
    const phoneNumber = "918969575765"
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <Card className="mb-4 w-80 shadow-lg border-2 animate-in slide-in-from-bottom-2">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-4 h-4 text-white" />
                </div>
                <span>Chat with us!</span>
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)} className="h-6 w-6 p-0">
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">Hi there! 👋 How can we help you today?</p>

            <div className="space-y-2">
              <Button
                onClick={handleDirectWhatsApp}
                className="w-full justify-start bg-green-600 hover:bg-green-700 text-white"
                size="sm"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Start Chat
              </Button>

              <Button
                onClick={handleCatalogRequest}
                variant="outline"
                className="w-full justify-start bg-transparent"
                size="sm"
              >
                <Phone className="w-4 h-4 mr-2" />
                Request Catalog
              </Button>
            </div>

            <div className="pt-2 border-t border-border">
              <div className="flex items-center space-x-2 text-xs text-muted-foreground mb-1">
                <Clock className="w-3 h-3" />
                <span>Usually replies instantly</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <MapPin className="w-3 h-3" />
                <span>Chhoti Kalyani, Muzaffarpur, Bihar, India 842001</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 animate-bounce"
        size="lg"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </Button>
    </div>
  )
}
