"use client"

import { useState } from "react"
import { 
  ArrowLeft, 
  ChevronRight, 
  User,
  Heart,
  Target,
  Bell,
  Shield,
  HelpCircle,
  Star,
  LogOut,
  LogIn,
  Smartphone,
  FileText,
  TrendingUp,
  Link2,
  Wifi,
  Bluetooth
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { BottomNav } from "@/components/bottom-nav"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"

const userProfileData = {
  name: "张小明",
  avatar: null,
  level: "健康达人 Lv.8",
  memberSince: "2023年3月",
  stats: {
    totalDays: 365,
    totalSteps: 2456000,
    achievements: 28,
  },
}

const healthGoals = [
  { label: "每日步数", value: "10,000", unit: "步" },
  { label: "每日睡眠", value: "8", unit: "小时" },
  { label: "每周运动", value: "5", unit: "次" },
]

const thirdPartyServices = [
  { id: "wechat", name: "微信运动", icon: "💬", connected: true, description: "同步步数到微信" },
  { id: "alipay", name: "支付宝", icon: "💰", connected: true, description: "同步运动数据" },
  { id: "apple-health", name: "Apple 健康", icon: "❤️", connected: false, description: "同步健康数据" },
  { id: "strava", name: "Strava", icon: "🏃", connected: false, description: "同步运动记录" },
  { id: "keep", name: "Keep", icon: "🏋️", connected: false, description: "同步运动课程" },
]

export default function ProfilePage() {
  const { isLoggedIn, logout, isLoading } = useAuth()
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [showThirdParty, setShowThirdParty] = useState(false)
  const [showLoginPrompt, setShowLoginPrompt] = useState(false)

  const menuItems = [
    {
      title: "账号与安全",
      items: [
        { icon: User, label: "个人资料", href: "/profile/info", requiresAuth: true },
        { icon: Heart, label: "健康档案", href: "/profile/health", requiresAuth: true },
        { icon: Target, label: "健康目标", href: "/profile/goals", requiresAuth: true },
      ],
    },
    {
      title: "通用设置",
      items: [
        { icon: Bell, label: "通知设置", href: "/profile/notifications", requiresAuth: false },
        { icon: Smartphone, label: "设备管理", href: "/devices", requiresAuth: false },
      ],
    },
    {
      title: "更多",
      items: [
        { icon: Link2, label: "连接三方", href: "#", action: "third-party", requiresAuth: true },
        { icon: FileText, label: "数据报告", href: "/profile/reports", requiresAuth: true },
        { icon: Star, label: "给我们评分", href: "#", requiresAuth: false },
        { icon: HelpCircle, label: "帮助与反馈", href: "/profile/help", requiresAuth: false },
        { icon: Shield, label: "隐私政策", href: "/profile/privacy", requiresAuth: false },
      ],
    },
  ]

  const handleDarkModeToggle = (checked: boolean) => {
    setIsDarkMode(checked)
    if (checked) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  const handleMenuClick = (item: { requiresAuth?: boolean; action?: string; href: string }) => {
    if (item.requiresAuth && !isLoggedIn) {
      setShowLoginPrompt(true)
      return false
    }
    if (item.action === "third-party") {
      setShowThirdParty(true)
      return false
    }
    return true
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold text-foreground">我的</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-4 space-y-6">
        {/* Profile Card - 区分登录/未登录状态 */}
        {isLoggedIn ? (
          <Card className="border-0 shadow-sm overflow-hidden">
            <CardContent className="p-6">
              <Link href="/profile/info">
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-10 w-10 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-card-foreground">{userProfileData.name}</h2>
                    <p className="text-sm text-primary font-medium">{userProfileData.level}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      加入于 {userProfileData.memberSince}
                    </p>
                  </div>
                </div>
              </Link>

              {/* Stats - 可点击 */}
              <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-border">
                <Link href="/profile/stats/days" className="text-center hover:bg-secondary/50 rounded-lg p-2 transition-colors">
                  <p className="text-xl font-bold text-card-foreground">
                    {userProfileData.stats.totalDays}
                  </p>
                  <p className="text-xs text-muted-foreground">累计天数</p>
                </Link>
                <Link href="/profile/stats/steps" className="text-center hover:bg-secondary/50 rounded-lg p-2 transition-colors">
                  <p className="text-xl font-bold text-card-foreground">
                    {(userProfileData.stats.totalSteps / 10000).toFixed(0)}万
                  </p>
                  <p className="text-xs text-muted-foreground">累计步数</p>
                </Link>
                <Link href="/profile/stats/achievements" className="text-center hover:bg-secondary/50 rounded-lg p-2 transition-colors">
                  <p className="text-xl font-bold text-card-foreground">
                    {userProfileData.stats.achievements}
                  </p>
                  <p className="text-xs text-muted-foreground">获得成就</p>
                </Link>
              </div>
            </CardContent>
          </Card>
        ) : (
          /* 未登录状态 */
          <Card className="border-0 shadow-sm overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 rounded-full bg-secondary flex items-center justify-center">
                  <User className="h-10 w-10 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-card-foreground">未登录</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    登录后同步数据，享受更多功能
                  </p>
                  <div className="flex gap-2 mt-3">
                    <Link href="/login">
                      <Button size="sm">
                        <LogIn className="h-4 w-4 mr-1" />
                        登录
                      </Button>
                    </Link>
                    <Link href="/register">
                      <Button size="sm" variant="outline">注册</Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* 未登录时的统计占位 */}
              <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-border">
                <div className="text-center p-2">
                  <p className="text-xl font-bold text-muted-foreground">--</p>
                  <p className="text-xs text-muted-foreground">累计天数</p>
                </div>
                <div className="text-center p-2">
                  <p className="text-xl font-bold text-muted-foreground">--</p>
                  <p className="text-xs text-muted-foreground">累计步数</p>
                </div>
                <div className="text-center p-2">
                  <p className="text-xl font-bold text-muted-foreground">--</p>
                  <p className="text-xs text-muted-foreground">获得成就</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Health Goals - 仅登录用户可见 */}
        {isLoggedIn && (
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-foreground">健康目标</h2>
              <Link href="/profile/goals" className="text-sm text-primary font-medium flex items-center gap-1">
                编辑 <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="grid grid-cols-3 gap-4">
                  {healthGoals.map((goal) => (
                    <div key={goal.label} className="text-center p-3 rounded-xl bg-secondary/50">
                      <p className="text-lg font-bold text-card-foreground">
                        {goal.value}
                        <span className="text-xs font-normal text-muted-foreground ml-1">
                          {goal.unit}
                        </span>
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">{goal.label}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {/* Quick Stats - 仅登录用户可见 */}
        {isLoggedIn && (
          <section>
            <Card className="border-0 shadow-sm bg-gradient-to-br from-accent/10 to-primary/10">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-accent/20">
                    <TrendingUp className="h-6 w-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-card-foreground">健康趋势良好</p>
                    <p className="text-sm text-muted-foreground">本周运动达标率 85%</p>
                  </div>
                  <Link href="/profile/reports">
                    <Button variant="outline" size="sm">
                      查看报告
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {/* 未登录提示 */}
        {!isLoggedIn && (
          <Card className="border-0 shadow-sm bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-primary/10">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-card-foreground">登录查看健康趋势</p>
                  <p className="text-sm text-muted-foreground">获取个性化健康报告和建议</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Dark Mode Toggle */}
        <section>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-secondary">
                    <svg className="h-4 w-4 text-secondary-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                  </div>
                  <div>
                    <span className="font-medium text-card-foreground">深色模式</span>
                    <p className="text-xs text-muted-foreground">切换应用主题</p>
                  </div>
                </div>
                <Switch 
                  checked={isDarkMode} 
                  onCheckedChange={handleDarkModeToggle}
                />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Menu Sections */}
        {menuItems.map((section) => (
          <section key={section.title}>
            <h2 className="font-semibold text-foreground mb-3">{section.title}</h2>
            <Card className="border-0 shadow-sm">
              <CardContent className="p-0 divide-y divide-border">
                {section.items.map((item) => {
                  const needsAuth = item.requiresAuth && !isLoggedIn
                  
                  if (item.action === "third-party") {
                    return (
                      <button
                        key={item.label}
                        onClick={() => handleMenuClick(item)}
                        className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors w-full text-left"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-xl ${needsAuth ? 'bg-secondary/50' : 'bg-secondary'}`}>
                            <item.icon className={`h-4 w-4 ${needsAuth ? 'text-muted-foreground' : 'text-secondary-foreground'}`} />
                          </div>
                          <span className={`font-medium ${needsAuth ? 'text-muted-foreground' : 'text-card-foreground'}`}>
                            {item.label}
                          </span>
                          {needsAuth && (
                            <span className="text-xs px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">
                              需登录
                            </span>
                          )}
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </button>
                    )
                  }
                  
                  if (needsAuth) {
                    return (
                      <button
                        key={item.label}
                        onClick={() => setShowLoginPrompt(true)}
                        className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors w-full text-left"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-xl bg-secondary/50">
                            <item.icon className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <span className="font-medium text-muted-foreground">{item.label}</span>
                          <span className="text-xs px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">
                            需登录
                          </span>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </button>
                    )
                  }
                  
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-secondary">
                          <item.icon className="h-4 w-4 text-secondary-foreground" />
                        </div>
                        <span className="font-medium text-card-foreground">{item.label}</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </Link>
                  )
                })}
              </CardContent>
            </Card>
          </section>
        ))}

        {/* Logout / Login Button */}
        {isLoggedIn ? (
          <Button 
            variant="outline" 
            className="w-full text-destructive border-destructive/30 hover:bg-destructive/10"
            onClick={logout}
          >
            <LogOut className="h-4 w-4 mr-2" />
            退出登录
          </Button>
        ) : (
          <Link href="/login" className="block">
            <Button className="w-full">
              <LogIn className="h-4 w-4 mr-2" />
              登录账号
            </Button>
          </Link>
        )}

        {/* Version */}
        <p className="text-center text-xs text-muted-foreground py-4">
          Auroai Link v2.1.0
        </p>
      </main>

      {/* Login Prompt Modal */}
      {showLoginPrompt && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-sm animate-in zoom-in-95 duration-200">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <LogIn className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">需要登录</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  此功能需要登录后才能使用
                </p>
                <div className="flex gap-3 w-full">
                  <Link href="/login" className="flex-1">
                    <Button className="w-full">立即登录</Button>
                  </Link>
                  <Button 
                    variant="outline" 
                    onClick={() => setShowLoginPrompt(false)}
                    className="flex-1"
                  >
                    取消
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Third Party Connection Modal */}
      {showThirdParty && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end justify-center">
          <div className="bg-background w-full max-w-md rounded-t-3xl animate-in slide-in-from-bottom duration-300">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">连接三方服务</h2>
                <Button variant="ghost" size="sm" onClick={() => setShowThirdParty(false)}>
                  关闭
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                连接第三方服务以同步您的健康和运动数据
              </p>
            </div>
            <div className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
              {thirdPartyServices.map((service) => (
                <Card key={service.id} className="border shadow-none">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center text-2xl">
                        {service.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium">{service.name}</h3>
                          {service.connected && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                              已连接
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                      </div>
                      <Button 
                        variant={service.connected ? "outline" : "default"} 
                        size="sm"
                      >
                        {service.connected ? "断开" : "连接"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {/* 扫码连接 */}
              <Card className="border border-dashed">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Bluetooth className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">扫码连接</h3>
                      <p className="text-sm text-muted-foreground">扫描二维码连接其他服务</p>
                    </div>
                    <Button variant="outline" size="sm">
                      扫码
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              {/* WiFi 同步 */}
              <Card className="border border-dashed">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Wifi className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">WiFi 同步</h3>
                      <p className="text-sm text-muted-foreground">通过局域网同步数据</p>
                    </div>
                    <Button variant="outline" size="sm">
                      设置
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="p-4 border-t border-border">
              <p className="text-xs text-muted-foreground text-center">
                连接第三方服务需要您的授权，我们将严格保护您的隐私数据
              </p>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  )
}
