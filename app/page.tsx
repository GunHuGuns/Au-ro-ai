"use client"

import { useState } from "react"
import { Bell, Plus, ChevronRight, Wifi, WifiOff, AlertTriangle, BluetoothOff, BatteryLow, CloudOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BottomNav } from "@/components/bottom-nav"
import { ConnectedDeviceGrid } from "@/components/home-devices"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { LoginPrompt } from "@/components/login-prompt"

// 异常场景类型
type ExceptionScenario = "normal" | "offline" | "bluetooth_off" | "no_devices" | "low_battery" | "sync_failed"

export default function HomePage() {
  const [isScanning, setIsScanning] = useState(false)
  const [scenario, setScenario] = useState<ExceptionScenario>("normal")
  const [showLoginPrompt, setShowLoginPrompt] = useState(false)
  const { isLoggedIn } = useAuth()
  
  // 根据场景设置连接数
  const connectedCount = scenario === "no_devices" ? 0 : 2

  // 获取场景状态
  const getScenarioConfig = () => {
    switch (scenario) {
      case "offline":
        return {
          networkStatus: "离线",
          networkIcon: WifiOff,
          networkColor: "text-destructive",
          networkBg: "bg-destructive/10",
          statusText: "网络已断开，显示缓存数据",
          showBanner: true,
          bannerType: "error" as const,
          bannerText: "网络连接已断开，部分功能不可用"
        }
      case "bluetooth_off":
        return {
          networkStatus: "蓝牙关闭",
          networkIcon: BluetoothOff,
          networkColor: "text-amber-600",
          networkBg: "bg-amber-500/10",
          statusText: "蓝牙已关闭，无法同步设备",
          showBanner: true,
          bannerType: "warning" as const,
          bannerText: "蓝牙已关闭，点击开启以连接设备"
        }
      case "no_devices":
        return {
          networkStatus: "良好",
          networkIcon: Wifi,
          networkColor: "text-accent",
          networkBg: "bg-accent/10",
          statusText: "暂无已连接设备",
          showBanner: false,
          bannerType: "info" as const,
          bannerText: ""
        }
      case "low_battery":
        return {
          networkStatus: "良好",
          networkIcon: BatteryLow,
          networkColor: "text-amber-600",
          networkBg: "bg-amber-500/10",
          statusText: "设备电量不足",
          showBanner: true,
          bannerType: "warning" as const,
          bannerText: "无线耳机电量仅剩 15%，请及时充电"
        }
      case "sync_failed":
        return {
          networkStatus: "同步失败",
          networkIcon: CloudOff,
          networkColor: "text-destructive",
          networkBg: "bg-destructive/10",
          statusText: "数据同步失败",
          showBanner: true,
          bannerType: "error" as const,
          bannerText: "数据同步失败，请检查网络后重试"
        }
      default:
        return {
          networkStatus: "良好",
          networkIcon: Wifi,
          networkColor: "text-accent",
          networkBg: "bg-accent/10",
          statusText: "所有设备运行正常",
          showBanner: false,
          bannerType: "info" as const,
          bannerText: ""
        }
    }
  }

  const config = getScenarioConfig()
  const NetworkIcon = config.networkIcon

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg">
        <div className="flex items-center justify-between px-4 py-3">
          <div>
            <h1 className="text-xl font-bold text-foreground">我的设备</h1>
            <p className="text-sm text-muted-foreground">{connectedCount} 个设备已连接</p>
          </div>
          <div className="flex items-center gap-1">
            <Link href="/add-device">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Plus className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/notifications">
              <Button variant="ghost" size="icon" className="rounded-full relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-destructive rounded-full" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* 异常场景横幅 */}
      {config.showBanner && (
        <div className={`px-4 py-3 flex items-center gap-3 ${
          config.bannerType === "error" 
            ? "bg-destructive/10 text-destructive" 
            : "bg-amber-50 text-amber-800"
        }`}>
          <AlertTriangle className="h-5 w-5 flex-shrink-0" />
          <span className="text-sm flex-1">{config.bannerText}</span>
          {scenario === "bluetooth_off" && (
            <Button size="sm" variant="outline" className="text-amber-800 border-amber-300">
              开启蓝牙
            </Button>
          )}
          {scenario === "sync_failed" && (
            <Button size="sm" variant="outline" className="text-destructive border-destructive/30">
              重试
            </Button>
          )}
        </div>
      )}

      {/* Main Content */}
      <main className="px-4 py-2 space-y-6">
        {/* Quick Status Bar */}
        <Card className={`border-0 shadow-sm ${
          scenario === "normal" 
            ? "bg-gradient-to-r from-primary/5 to-accent/5" 
            : config.networkBg
        }`}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-full ${config.networkBg}`}>
                  <NetworkIcon className={`h-5 w-5 ${config.networkColor}`} />
                </div>
                <div>
                  <p className={`font-medium ${scenario !== "normal" ? config.networkColor : "text-foreground"}`}>
                    网络状态{config.networkStatus}
                  </p>
                  <p className="text-xs text-muted-foreground">{config.statusText}</p>
                </div>
              </div>
              <Button 
                variant="secondary" 
                size="sm"
                onClick={() => setIsScanning(true)}
                disabled={isScanning || scenario === "offline" || scenario === "bluetooth_off"}
              >
                {isScanning ? "扫描中..." : "扫描设备"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Connected Devices Grid */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground">已连接设备</h2>
            <Link href="/devices" className="text-sm text-primary font-medium flex items-center gap-1">
              管理 <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          
          {scenario === "no_devices" ? (
            <Card className="border-0 shadow-sm">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Plus className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="font-medium text-foreground mb-2">暂无已连接设备</p>
                <p className="text-sm text-muted-foreground mb-4">添加您的第一台智能设备开始使用</p>
                <Link href="/add-device">
                  <Button>添加设备</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <ConnectedDeviceGrid lowBattery={scenario === "low_battery"} offline={scenario === "offline"} />
          )}
        </section>

        {/* Recent Activity */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground">最近活动</h2>
            {isLoggedIn ? (
              <Link href="/sports" className="text-sm text-primary font-medium flex items-center gap-1">
                全部 <ChevronRight className="h-4 w-4" />
              </Link>
            ) : (
              <button 
                className="text-sm text-primary font-medium flex items-center gap-1"
                onClick={() => setShowLoginPrompt(true)}
              >
                全部 <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
          
          {scenario === "offline" ? (
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4 text-center">
                <CloudOff className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">网络不可用，无法加载活动记录</p>
              </CardContent>
            </Card>
          ) : scenario === "no_devices" ? (
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4 text-center">
                <p className="text-sm text-muted-foreground">连接设备后查看活动记录</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-2">
              {[
                { 
                  device: "无线耳机", 
                  action: scenario === "sync_failed" ? "同步失败" : "完成同步", 
                  time: "5分钟前", 
                  icon: "🎧",
                  error: scenario === "sync_failed"
                },
                { 
                  device: "无线耳机", 
                  action: scenario === "low_battery" ? "电量不足 15%" : "固件已更新", 
                  time: "1小时前", 
                  icon: "🎧",
                  error: scenario === "low_battery"
                },
              ].map((activity, index) => (
                <Card key={index} className="border-0 shadow-sm">
                  <CardContent className="p-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{activity.icon}</span>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{activity.device}</p>
                        <p className={`text-xs ${activity.error ? "text-destructive" : "text-muted-foreground"}`}>
                          {activity.action}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        {/* 测试面板 - 展开放在底部 */}
        <section>
          <Card className="border-0 shadow-sm bg-slate-50">
            <CardContent className="p-4">
              <h3 className="text-sm font-medium text-slate-600 mb-3">异常场景测试面板</h3>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "normal", label: "正常状态", desc: "所有功能正常" },
                  { id: "offline", label: "网络断开", desc: "无网络连接" },
                  { id: "bluetooth_off", label: "蓝牙关闭", desc: "蓝牙未开启" },
                  { id: "no_devices", label: "无设备", desc: "无已连接设备" },
                  { id: "low_battery", label: "电量不足", desc: "设备电量低" },
                  { id: "sync_failed", label: "同步失败", desc: "数据同步异常" },
                ].map((item) => (
                  <button
                    key={item.id}
                    className={`p-3 rounded-lg text-left transition-all ${
                      scenario === item.id 
                        ? "bg-primary text-white shadow-md" 
                        : "bg-white border border-slate-200 hover:border-primary/50"
                    }`}
                    onClick={() => setScenario(item.id as ExceptionScenario)}
                  >
                    <p className={`text-xs font-medium ${scenario === item.id ? "text-white" : "text-slate-700"}`}>
                      {item.label}
                    </p>
                    <p className={`text-xs mt-0.5 ${scenario === item.id ? "text-white/80" : "text-slate-400"}`}>
                      {item.desc}
                    </p>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <BottomNav />

      {/* 登录提示 */}
      <LoginPrompt 
        open={showLoginPrompt} 
        onOpenChange={setShowLoginPrompt}
        title="查看更多活动需要登录"
        description="登录后可查看完整的活动历史记录"
      />
    </div>
  )
}
