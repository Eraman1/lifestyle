"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Edit, Trash2, ShoppingBag, Package, BarChart3, Users } from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface Garment {
  id: number
  name: string
  price: number
  originalPrice: number
  category: string
  description: string
  image: string
  inStock: boolean
  sizes: string[]
  colors: string[]
}

const initialGarments: Garment[] = [
  {
    id: 1,
    name: "Premium Cotton Shirt",
    price: 2499,
    originalPrice: 3499,
    category: "Shirts",
    description: "High-quality cotton dress shirt perfect for formal occasions",
    image: "/premium-white-cotton-dress-shirt-on-hanger.jpg",
    inStock: true,
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Blue", "Black"],
  },
  {
    id: 2,
    name: "Slim Fit Chinos",
    price: 1899,
    originalPrice: 2499,
    category: "Trousers",
    description: "Comfortable slim-fit chinos for casual and semi-formal wear",
    image: "/navy-blue-slim-fit-chino-pants-folded.jpg",
    inStock: true,
    sizes: ["30", "32", "34", "36"],
    colors: ["Navy", "Khaki", "Black"],
  },
]

export default function AdminPanel() {
  const [garments, setGarments] = useState<Garment[]>(initialGarments)
  const [isAddingGarment, setIsAddingGarment] = useState(false)
  const [editingGarment, setEditingGarment] = useState<Garment | null>(null)

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    originalPrice: "",
    category: "",
    description: "",
    image: "",
    sizes: "",
    colors: "",
  })

  const categories = ["Shirts", "T-Shirts", "Trousers", "Jeans", "Blazers", "Polo", "Accessories"]

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.price || !formData.category) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    const newGarment: Garment = {
      id: editingGarment ? editingGarment.id : Date.now(),
      name: formData.name,
      price: Number.parseInt(formData.price),
      originalPrice: Number.parseInt(formData.originalPrice) || Number.parseInt(formData.price),
      category: formData.category,
      description: formData.description,
      image: formData.image || "/mens-clothing-display.png",
      inStock: true,
      sizes: formData.sizes
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s),
      colors: formData.colors
        .split(",")
        .map((c) => c.trim())
        .filter((c) => c),
    }

    if (editingGarment) {
      setGarments((prev) => prev.map((g) => (g.id === editingGarment.id ? newGarment : g)))
      setEditingGarment(null)
      toast({
        title: "Success",
        description: "Garment updated successfully",
      })
    } else {
      setGarments((prev) => [...prev, newGarment])
      toast({
        title: "Success",
        description: "New garment added successfully",
      })
    }

    setFormData({
      name: "",
      price: "",
      originalPrice: "",
      category: "",
      description: "",
      image: "",
      sizes: "",
      colors: "",
    })
    setIsAddingGarment(false)
  }

  const handleEdit = (garment: Garment) => {
    setEditingGarment(garment)
    setFormData({
      name: garment.name,
      price: garment.price.toString(),
      originalPrice: garment.originalPrice.toString(),
      category: garment.category,
      description: garment.description,
      image: garment.image,
      sizes: garment.sizes.join(", "),
      colors: garment.colors.join(", "),
    })
    setIsAddingGarment(true)
  }

  const handleDelete = (id: number) => {
    setGarments((prev) => prev.filter((g) => g.id !== id))
    toast({
      title: "Success",
      description: "Garment deleted successfully",
    })
  }

  const toggleStock = (id: number) => {
    setGarments((prev) => prev.map((g) => (g.id === id ? { ...g, inStock: !g.inStock } : g)))
  }

  const stats = {
    totalProducts: garments.length,
    inStock: garments.filter((g) => g.inStock).length,
    outOfStock: garments.filter((g) => !g.inStock).length,
    totalValue: garments.reduce((sum, g) => sum + g.price, 0),
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Lifestyle Admin</h1>
                <p className="text-xs text-muted-foreground">Inventory Management</p>
              </div>
            </div>
            <Button onClick={() => (window.location.href = "/")} variant="outline">
              Back to Store
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="add-product">Add Product</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalProducts}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">In Stock</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{stats.inStock}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">{stats.outOfStock}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Value</CardTitle>
                  <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹{stats.totalValue.toLocaleString()}</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">New product added: Premium Cotton Shirt</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Stock updated for Slim Fit Chinos</p>
                      <p className="text-xs text-muted-foreground">5 hours ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-foreground">Product Inventory</h2>
              <Button onClick={() => setIsAddingGarment(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {garments.map((garment) => (
                <Card key={garment.id} className="overflow-hidden">
                  <div className="relative">
                    <img
                      src={garment.image || "/placeholder.svg"}
                      alt={garment.name}
                      className="w-full h-48 object-cover"
                    />
                    <Badge
                      className={`absolute top-2 right-2 ${
                        garment.inStock ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"
                      }`}
                    >
                      {garment.inStock ? "In Stock" : "Out of Stock"}
                    </Badge>
                  </div>

                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{garment.category}</Badge>
                      <div className="flex space-x-1">
                        <Button size="sm" variant="outline" onClick={() => handleEdit(garment)}>
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleDelete(garment.id)}>
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>

                    <h3 className="font-semibold text-foreground mb-2">{garment.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{garment.description}</p>

                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold">₹{garment.price}</span>
                        {garment.originalPrice > garment.price && (
                          <span className="text-sm text-muted-foreground line-through">₹{garment.originalPrice}</span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <p className="text-xs text-muted-foreground">Sizes:</p>
                        <div className="flex flex-wrap gap-1">
                          {garment.sizes.map((size) => (
                            <Badge key={size} variant="secondary" className="text-xs">
                              {size}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Colors:</p>
                        <div className="flex flex-wrap gap-1">
                          {garment.colors.map((color) => (
                            <Badge key={color} variant="secondary" className="text-xs">
                              {color}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Button
                      className="w-full mt-3"
                      variant={garment.inStock ? "outline" : "default"}
                      onClick={() => toggleStock(garment.id)}
                    >
                      {garment.inStock ? "Mark Out of Stock" : "Mark In Stock"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Add Product Tab */}
          <TabsContent value="add-product">
            <Card>
              <CardHeader>
                <CardTitle>{editingGarment ? "Edit Product" : "Add New Product"}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Product Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="e.g., Premium Cotton Shirt"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">Category *</Label>
                      <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="price">Price (₹) *</Label>
                      <Input
                        id="price"
                        type="number"
                        value={formData.price}
                        onChange={(e) => handleInputChange("price", e.target.value)}
                        placeholder="2499"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="originalPrice">Original Price (₹)</Label>
                      <Input
                        id="originalPrice"
                        type="number"
                        value={formData.originalPrice}
                        onChange={(e) => handleInputChange("originalPrice", e.target.value)}
                        placeholder="3499"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="sizes">Available Sizes</Label>
                      <Input
                        id="sizes"
                        value={formData.sizes}
                        onChange={(e) => handleInputChange("sizes", e.target.value)}
                        placeholder="S, M, L, XL"
                      />
                      <p className="text-xs text-muted-foreground">Separate sizes with commas</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="colors">Available Colors</Label>
                      <Input
                        id="colors"
                        value={formData.colors}
                        onChange={(e) => handleInputChange("colors", e.target.value)}
                        placeholder="White, Blue, Black"
                      />
                      <p className="text-xs text-muted-foreground">Separate colors with commas</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                      placeholder="High-quality cotton dress shirt perfect for formal occasions"
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="image">Image URL</Label>
                    <Input
                      id="image"
                      value={formData.image}
                      onChange={(e) => handleInputChange("image", e.target.value)}
                      placeholder="https://example.com/image.jpg"
                    />
                    <p className="text-xs text-muted-foreground">Leave empty to use placeholder image</p>
                  </div>

                  <div className="flex space-x-4">
                    <Button type="submit" className="flex-1">
                      {editingGarment ? "Update Product" : "Add Product"}
                    </Button>
                    {(isAddingGarment || editingGarment) && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setIsAddingGarment(false)
                          setEditingGarment(null)
                          setFormData({
                            name: "",
                            price: "",
                            originalPrice: "",
                            category: "",
                            description: "",
                            image: "",
                            sizes: "",
                            colors: "",
                          })
                        }}
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
