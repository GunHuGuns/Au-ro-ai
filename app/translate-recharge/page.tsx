"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { 
  ArrowLeft, 
  Clock,
  CreditCard,
  Check,
  Zap,
  Gift,
  Shield,
  ChevronRight,
  AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useTranslate } from "@/contexts/translate-context"
import { useAuth } from "@/contexts/auth-context"
import { LoginPrompt } from "@/components/login-prompt"

// 套餐配置
const packages = [
  { id: "1h", hours: 1, minutes: 60, price: 6, originalPrice: 10, popular: false },
  { id: "5h", hours: 5, minutes: 300, price: 25, originalPrice: 50, popular: true },
  { id: "10h", hours: 10, minutes: 600, price: 45, originalPrice: 100, popular: false },
  { id: "20h", hours: 20, minutes: 1200, price: 80, originalPrice: 200, popular: false },
]

// 支付方式
const paymentMethods = [
  { id: "alipay", name: "支付宝", icon: "💳", color: "bg-blue-500" },
  { id: "wechat", name: "微信支付", icon: "💬", color: "bg-green-500" },
  { id: "apple", name: "Apple Pay", icon: "🍎", color: "bg-black" },
]

export default function TranslateRechargePage() {
  const router = useRouter()
  const { isLoggedIn } = useAuth()
  const { quota, getRemainingFreeMinutes, getTotalRemainingMinutes, purchaseMinutes } = useTranslate()
  const [selectedPackage, setSelectedPackage] = useState("5h")
  const [selectedPayment, setSelectedPayment] = useState("alipay")
  const [isPurchasing, setIsPurchasing] = useState(false)
  const [showLoginPrompt, setShowLoginPrompt] = useState(false)

  const freeRemaining = getRemainingFreeMinutes()
  const totalRemaining = getTotalRemainingMinutes()
  const freeUsedPercent = (quota.freeMinutesUsed / quota.freeMinutesTotal) * 100

  const handlePurchase = () => {
    if (!isLoggedIn) {
      setShowLoginPrompt(true)
      return
    }

    setIsPurchasing(true)
    const pkg = packages.find(p => p.id === selectedPackage)
    
    // 模拟支付过程
    setTimeout(() => {
      if (pkg) {
        purchaseMinutes(pkg.minutes)
      }
      setIsPurchasing(false)
      router.back()
    }, 1500)
  }

  const formatMinutes = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours > 0 && mins > 0) return `${hours}小时${mins}分钟`
    if (hours > 0) return `${hours}小时`
    return `${mins}分钟`
  }

  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold">翻译时长充值</h1>
        </div>
      </header>

      <main className="px-4 py-4 space-y-6">
        {/* 当前余额 */}
        <Card className="border-0 shadow-sm bg-gradient-to-br from-primary/10 to-accent/10">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <span className="font-medium">剩余时长</span>
              </div>
              <span className="text-2xl font-bold text-primary">{formatMinutes(totalRemaining)}</span>
            </div>
            
            {/* 免费额度进度条 */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">本月免费额度</span>
                <span className="text-muted-foreground">{formatMinutes(freeRemaining)} / 5小时</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${100 - freeUsedPercent}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                每月1日重置免费额度，付费时长永久有效
              </p>
            </div>

            {/* 付费余额 */}
            {quota.paidMinutesRemaining > 0 && (
              <div className="mt-3 pt-3 border-t border-border/50">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">付费时长余额</span>
                  <span className="font-medium">{formatMinutes(quota.paidMinutesRemaining)}</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* 额度不足提示 */}
        {totalRemaining < 30 && (
          <div className="flex items-center gap-2 p-3 bg-amber-50 text-amber-800 rounded-lg">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <p className="text-sm">您的翻译时长即将用尽，建议及时充值以免影响使用</p>
          </div>
        )}

        {/* 套餐选择 */}
        <section>
          <h2 className="font-semibold mb-3">选择套餐</h2>
          <div className="grid grid-cols-2 gap-3">
            {packages.map((pkg) => (
              <Card 
                key={pkg.id}
                className={`cursor-pointer transition-all relative overflow-hidden ${
                  selectedPackage === pkg.id 
                    ? "border-primary ring-2 ring-primary/20" 
                    : "border-border hover:border-primary/50"
                }`}
                onClick={() => setSelectedPackage(pkg.id)}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-bl">
                    推荐
                  </div>
                )}
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-bold">{pkg.hours}小时</span>
                    {selectedPackage === pkg.id && (
                      <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <Check className="h-3 w-3 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-primary">¥{pkg.price}</span>
                    <span className="text-sm text-muted-foreground line-through">¥{pkg.originalPrice}</span>
                  </div>
                  <div className="mt-1 text-xs text-green-600">
                    省 ¥{pkg.originalPrice - pkg.price}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 支付方式 */}
        <section>
          <h2 className="font-semibold mb-3">支付方式</h2>
          <div className="space-y-2">
            {paymentMethods.map((method) => (
              <Card 
                key={method.id}
                className={`cursor-pointer transition-all ${
                  selectedPayment === method.id 
                    ? "border-primary" 
                    : "border-border hover:border-primary/50"
                }`}
                onClick={() => setSelectedPayment(method.id)}
              >
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{method.icon}</span>
                      <span className="font-medium">{method.name}</span>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedPayment === method.id 
                        ? "border-primary bg-primary" 
                        : "border-border"
                    }`}>
                      {selectedPayment === method.id && (
                        <Check className="h-3 w-3 text-primary-foreground" />
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 服务说明 */}
        <section>
          <h2 className="font-semibold mb-3">服务说明</h2>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-start gap-3">
                <Gift className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">免费额度</p>
                  <p className="text-sm text-muted-foreground">每月赠送5小时免费翻译时长，每月1日自动重置</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Zap className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">付费时长</p>
                  <p className="text-sm text-muted-foreground">购买的时长永久有效，不会过期清零</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">使用顺序</p>
                  <p className="text-sm text-muted-foreground">优先消耗免费额度，免费额度用尽后消耗付费时长</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 适用功能 */}
        <section>
          <h2 className="font-semibold mb-3">适用功能</h2>
          <div className="grid grid-cols-2 gap-2">
            {[
              { name: "面对面翻译", desc: "双人对话翻译" },
              { name: "同声传译", desc: "实时语音翻译" },
              { name: "通话翻译", desc: "电话同声传译" },
              { name: "会议总结", desc: "会议内容记录" },
            ].map((item) => (
              <Card key={item.name} className="border-0 shadow-sm">
                <CardContent className="p-3">
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* 底部购买按钮 */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4 max-w-md mx-auto">
        <div className="flex items-center justify-between mb-3">
          <span className="text-muted-foreground">应付金额</span>
          <span className="text-2xl font-bold text-primary">
            ¥{packages.find(p => p.id === selectedPackage)?.price}
          </span>
        </div>
        <Button 
          className="w-full h-12" 
          onClick={handlePurchase}
          disabled={isPurchasing}
        >
          {isPurchasing ? "支付中..." : "立即充值"}
        </Button>
        <p className="text-xs text-center text-muted-foreground mt-2">
          购买即视为同意《充值服务协议》
        </p>
      </div>

      {/* 登录提示 */}
      <LoginPrompt 
        open={showLoginPrompt} 
        onOpenChange={setShowLoginPrompt}
        title="充值需要登录"
        description="登录后可购买翻译时长，数据将同步到云端"
      />
    </div>
  )
}
