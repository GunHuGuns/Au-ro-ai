"use client"

import { useState } from "react"
import { Bell, Plus, ChevronRight, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BottomNav } from "@/components/bottom-nav"
import { ConnectedDeviceGrid } from "@/components/home-devices"
import Link from "next/link"

// 异常场景类型
type ExceptionScenario = "normal" | "offline" | "bluetooth_off" | "no_devices" | "low_battery" | "sync_failed"

export default function HomePage() {
  const [scenario, setScenario] = useState<ExceptionScenario>("normal")
  
  // 根据场景设置连接数
  const connectedCount = scenario === "no_devices" ? 0 : 2

  // 获取场景横幅状态
  const getScenarioConfig = () => {
    switch (scenario) {
      case "offline":
        return {
          showBanner: true,
          bannerType: "error" as const,
          bannerText: "网络连接已断开，部分功能不可用"
        }
      case "bluetooth_off":
        return {
          showBanner: true,
          bannerType: "warning" as const,
          bannerText: "蓝牙已关闭，点击开启以连接设备"
        }
      case "low_battery":
        return {
          showBanner: true,
          bannerType: "warning" as const,
          bannerText: "无线耳机电量仅剩 15%，请及时充电"
        }
      case "sync_failed":
        return {
          showBanner: true,
          bannerType: "error" as const,
          bannerText: "数据同步失败，请检查网络后重试"
        }
      default:
        return {
          showBanner: false,
          bannerType: "info" as const,
          bannerText: ""
        }
    }
  }

  const config = getScenarioConfig()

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
    </div>
  )
}
