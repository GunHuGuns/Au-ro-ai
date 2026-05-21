"use client"

import { ArrowLeft, Footprints, TrendingUp, Target, Trophy, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const weeklyData = [
  { day: "周一", steps: 8500 },
  { day: "周二", steps: 12300 },
  { day: "周三", steps: 9800 },
  { day: "周四", steps: 15600 },
  { day: "周五", steps: 7200 },
  { day: "周六", steps: 18900 },
  { day: "周日", steps: 14500 },
]

const monthlyStats = [
  { month: "1月", steps: 285000 },
  { month: "2月", steps: 265000 },
  { month: "3月", steps: 312000 },
  { month: "4月", steps: 298000 },
  { month: "5月", steps: 325000 },
  { month: "6月", steps: 289000 },
]

const records = [
  { label: "单日最高", value: 32456, unit: "步", date: "2024-01-15" },
  { label: "单周最高", value: 98765, unit: "步", date: "2024年第3周" },
  { label: "单月最高", value: 425000, unit: "步", date: "2024年3月" },
]

const totalSteps = 2456000
const totalDistance = 1720.5 // km
const totalCalories = 98400 // kcal

export default function StepsStatsPage() {
  const maxWeeklySteps = Math.max(...weeklyData.map(d => d.steps))
  const dailyGoal = 10000

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <Link href="/profile">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold text-foreground">累计步数</h1>
        </div>
      </header>

      <main className="px-4 py-4 space-y-6">
        {/* Total Steps Card */}
        <Card className="border-0 shadow-sm bg-gradient-to-br from-green-500/10 to-emerald-500/10">
          <CardContent className="p-6 text-center">
            <div className="inline-flex p-4 rounded-full bg-green-500/20 mb-4">
              <Footprints className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <p className="text-4xl font-bold text-foreground">
              {(totalSteps / 10000).toFixed(0)}
              <span className="text-lg font-normal text-muted-foreground ml-1">万步</span>
            </p>
            <p className="text-muted-foreground mt-2">累计行走步数</p>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <div className="inline-flex p-3 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-3">
                <MapPin className="h-5 w-5 text-blue-500" />
              </div>
              <p className="text-2xl font-bold text-foreground">{totalDistance.toFixed(0)}</p>
              <p className="text-sm text-muted-foreground">累计公里</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <div className="inline-flex p-3 rounded-full bg-orange-100 dark:bg-orange-900/30 mb-3">
                <TrendingUp className="h-5 w-5 text-orange-500" />
              </div>
              <p className="text-2xl font-bold text-foreground">{(totalCalories / 1000).toFixed(1)}万</p>
              <p className="text-sm text-muted-foreground">累计千卡</p>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Chart */}
        <section>
          <h2 className="font-semibold text-foreground mb-3">本周步数</h2>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-end justify-between h-32 gap-2">
                {weeklyData.map((item, index) => {
                  const isToday = index === new Date().getDay() - 1 || (index === 6 && new Date().getDay() === 0)
                  const reachedGoal = item.steps >= dailyGoal
                  return (
                    <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {(item.steps / 1000).toFixed(1)}k
                      </span>
                      <div 
                        className={`w-full rounded-t-sm transition-all ${
                          reachedGoal 
                            ? 'bg-green-500' 
                            : isToday 
                              ? 'bg-primary' 
                              : 'bg-primary/50'
                        }`}
                        style={{ height: `${(item.steps / maxWeeklySteps) * 80}%`, minHeight: '8px' }}
                      />
                      <span className={`text-xs ${isToday ? 'text-primary font-bold' : 'text-muted-foreground'}`}>
                        {item.day.slice(1)}
                      </span>
                    </div>
                  )
                })}
              </div>
              <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-xs text-muted-foreground">达标</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary/50" />
                  <span className="text-xs text-muted-foreground">未达标</span>
                </div>
                <div className="text-right">
                  <p className="font-bold">{weeklyData.reduce((a, b) => a + b.steps, 0).toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">本周总步数</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Goal Progress */}
        <section>
          <h2 className="font-semibold text-foreground mb-3">目标完成</h2>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">每日10,000步</p>
                  <p className="text-sm text-muted-foreground">本月达标 22 天</p>
                </div>
                <span className="text-2xl font-bold text-primary">73%</span>
              </div>
              <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '73%' }} />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Records */}
        <section>
          <h2 className="font-semibold text-foreground mb-3">个人记录</h2>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-0 divide-y divide-border">
              {records.map((record) => (
                <div key={record.label} className="flex items-center gap-4 p-4">
                  <div className="p-2 rounded-full bg-yellow-100 dark:bg-yellow-900/30">
                    <Trophy className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{record.label}</p>
                    <p className="text-sm text-muted-foreground">{record.date}</p>
                  </div>
                  <span className="text-lg font-bold">
                    {record.value.toLocaleString()}
                    <span className="text-sm font-normal text-muted-foreground ml-1">{record.unit}</span>
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* Fun Facts */}
        <section>
          <h2 className="font-semibold text-foreground mb-3">趣味数据</h2>
          <Card className="border-0 shadow-sm bg-gradient-to-br from-purple-500/10 to-pink-500/10">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">相当于绕地球</span>
                <span className="font-bold">{(totalDistance / 40075 * 100).toFixed(2)}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">相当于登珠峰</span>
                <span className="font-bold">{Math.floor(totalDistance / 8.8)} 次</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">消耗食物热量</span>
                <span className="font-bold">{Math.floor(totalCalories / 500)} 顿饭</span>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
