"use client"

import { useState } from "react"
import { 
  Search, 
  Bell,
  ChevronRight,
  Heart,
  Star,
  ShoppingCart,
  Filter,
  SlidersHorizontal,
  Truck,
  Shield,
  Percent,
  Tag,
  Clock,
  Flame,
  Zap
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/components/bottom-nav"
import Link from "next/link"

const categories = [
  { id: "all", name: "全部", icon: "🏠" },
  { id: "watch", name: "智能手表", icon: "⌚" },
  { id: "band", name: "智能手环", icon: "📿" },
  { id: "earbuds", name: "无线耳机", icon: "🎧" },
  { id: "scale", name: "智能秤", icon: "⚖️" },
  { id: "accessories", name: "配件", icon: "🔌" },
]

const banners = [
  {
    id: 1,
    title: "新品首发",
    subtitle: "GT5 Pro 钛金版",
    discount: "立减300元",
    color: "from-slate-800 to-slate-900",
  },
  {
    id: 2,
    title: "春季大促",
    subtitle: "全场低至5折",
    discount: "限时特惠",
    color: "from-red-500 to-orange-500",
  },
]

const flashSaleProducts = [
  {
    id: 1,
    name: "智能手环 8",
    originalPrice: 269,
    salePrice: 199,
    image: "/api/placeholder/100/100",
    soldPercent: 78,
    remaining: 45,
  },
  {
    id: 2,
    name: "无线运动耳机",
    originalPrice: 399,
    salePrice: 299,
    image: "/api/placeholder/100/100",
    soldPercent: 65,
    remaining: 120,
  },
  {
    id: 3,
    name: "硅胶表带",
    originalPrice: 99,
    salePrice: 49,
    image: "/api/placeholder/100/100",
    soldPercent: 92,
    remaining: 18,
  },
]

const recommendedProducts = [
  {
    id: 1,
    name: "智能手表 GT5 Pro",
    description: "钛金属表壳 | 蓝宝石玻璃 | 14天续航",
    price: 2699,
    originalPrice: 2999,
    rating: 4.9,
    reviews: 12580,
    image: "/api/placeholder/200/200",
    tags: ["新品", "热销"],
    favorite: false,
  },
  {
    id: 2,
    name: "运动智能手环 9",
    description: "轻薄舒适 | 血氧监测 | 21天续航",
    price: 329,
    originalPrice: 399,
    rating: 4.8,
    reviews: 8960,
    image: "/api/placeholder/200/200",
    tags: ["爆款"],
    favorite: true,
  },
  {
    id: 3,
    name: "真无线运动耳机 Pro",
    description: "主动降噪 | IP68防水 | 30小时续航",
    price: 799,
    originalPrice: 999,
    rating: 4.7,
    reviews: 5680,
    image: "/api/placeholder/200/200",
    tags: [],
    favorite: false,
  },
  {
    id: 4,
    name: "智能体脂秤 S3",
    description: "14项身体指标 | 全家共享 | WiFi连接",
    price: 199,
    originalPrice: 259,
    rating: 4.8,
    reviews: 15680,
    image: "/api/placeholder/200/200",
    tags: ["热销"],
    favorite: false,
  },
  {
    id: 5,
    name: "皮质表带 商务款",
    description: "意大利真皮 | 快拆设计 | 多色可选",
    price: 169,
    originalPrice: 199,
    rating: 4.6,
    reviews: 2340,
    image: "/api/placeholder/200/200",
    tags: [],
    favorite: false,
  },
  {
    id: 6,
    name: "磁吸充电底座",
    description: "二合一充电 | 手表+耳机 | 快速充电",
    price: 149,
    originalPrice: 179,
    rating: 4.7,
    reviews: 3450,
    image: "/api/placeholder/200/200",
    tags: ["配件"],
    favorite: false,
  },
]

const services = [
  { icon: Truck, label: "顺丰包邮" },
  { icon: Shield, label: "正品保证" },
  { icon: Clock, label: "7天退换" },
  { icon: Percent, label: "会员折扣" },
]

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [currentBanner, setCurrentBanner] = useState(0)
  const [cartCount, setCartCount] = useState(2)

  // 倒计时
  const flashSaleEndTime = "02:45:30"

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="搜索商品..." 
                className="pl-10 bg-secondary border-0"
              />
            </div>
            <Link href="/shop/cart" className="relative">
              <Button variant="ghost" size="icon">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>
            <Link href="/shop/orders">
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="px-4 py-4 space-y-6">
        {/* Banner */}
        <section>
          <div className="relative rounded-2xl overflow-hidden">
            <div className={`bg-gradient-to-r ${banners[currentBanner].color} p-6 h-36`}>
              <div className="relative z-10">
                <p className="text-white/80 text-sm">{banners[currentBanner].subtitle}</p>
                <h2 className="text-2xl font-bold text-white mt-1">
                  {banners[currentBanner].title}
                </h2>
                <Badge className="mt-2 bg-white/20 text-white hover:bg-white/30">
                  {banners[currentBanner].discount}
                </Badge>
              </div>
            </div>
            <div className="absolute bottom-3 right-3 flex gap-1.5">
              {banners.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentBanner(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === currentBanner ? "w-4 bg-white" : "w-1.5 bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide -mx-4 px-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex flex-col items-center gap-2 min-w-[60px] ${
                  activeCategory === cat.id ? "opacity-100" : "opacity-70"
                }`}
              >
                <div className={`p-3 rounded-2xl ${
                  activeCategory === cat.id 
                    ? "bg-primary/10 ring-2 ring-primary" 
                    : "bg-secondary"
                }`}>
                  <span className="text-2xl">{cat.icon}</span>
                </div>
                <span className={`text-xs font-medium ${
                  activeCategory === cat.id ? "text-primary" : ""
                }`}>
                  {cat.name}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Services */}
        <section>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-3">
              <div className="flex items-center justify-around">
                {services.map((service) => (
                  <div key={service.label} className="flex items-center gap-1.5 text-muted-foreground">
                    <service.icon className="h-4 w-4 text-primary" />
                    <span className="text-xs">{service.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Flash Sale */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-orange-500" />
              <h2 className="font-semibold text-foreground">限时秒杀</h2>
              <div className="flex items-center gap-1 ml-2 px-2 py-0.5 rounded bg-red-500/10">
                <Clock className="h-3.5 w-3.5 text-red-500" />
                <span className="text-xs font-mono text-red-500">{flashSaleEndTime}</span>
              </div>
            </div>
            <Link href="#" className="text-sm text-primary flex items-center gap-1">
              更多 <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide -mx-4 px-4">
            {flashSaleProducts.map((product) => (
              <Card key={product.id} className="border-0 shadow-sm shrink-0 w-32">
                <CardContent className="p-3">
                  <div className="h-20 w-full rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 mb-2 flex items-center justify-center">
                    <span className="text-3xl">⌚</span>
                  </div>
                  <h3 className="text-sm font-medium truncate">{product.name}</h3>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-red-500 font-bold">¥{product.salePrice}</span>
                    <span className="text-xs text-muted-foreground line-through">¥{product.originalPrice}</span>
                  </div>
                  <div className="mt-2">
                    <div className="w-full h-1.5 bg-red-100 dark:bg-red-900/30 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full" 
                        style={{ width: `${product.soldPercent}%` }} 
                      />
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      已售{product.soldPercent}% 仅剩{product.remaining}件
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Hot Products */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-orange-500" />
              <h2 className="font-semibold text-foreground">热销推荐</h2>
            </div>
            <Button variant="ghost" size="sm" className="h-8">
              <SlidersHorizontal className="h-4 w-4 mr-1" />
              筛选
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {recommendedProducts.map((product) => (
              <Card key={product.id} className="border-0 shadow-sm overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative h-36 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center">
                    <span className="text-5xl">⌚</span>
                    <button className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 dark:bg-black/50">
                      <Heart className={`h-4 w-4 ${product.favorite ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
                    </button>
                    {product.tags.length > 0 && (
                      <div className="absolute top-2 left-2 flex gap-1">
                        {product.tags.map((tag) => (
                          <span 
                            key={tag}
                            className={`text-[10px] px-1.5 py-0.5 rounded ${
                              tag === "新品" 
                                ? "bg-blue-500 text-white" 
                                : tag === "热销" || tag === "爆款"
                                  ? "bg-red-500 text-white"
                                  : "bg-gray-500 text-white"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="font-medium text-sm truncate">{product.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">{product.description}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs">{product.rating}</span>
                      <span className="text-xs text-muted-foreground">({product.reviews})</span>
                    </div>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-red-500 font-bold">¥{product.price}</span>
                      <span className="text-xs text-muted-foreground line-through">¥{product.originalPrice}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
