"use client"

import { ArrowLeft, Calendar, TrendingUp, Award, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const monthlyData = [
  { month: "1月", days: 28 },
  { month: "2月", days: 25 },
  { month: "3月", days: 31 },
  { month: "4月", days: 29 },
  { month: "5月", days: 30 },
  { month: "6月", days: 28 },
  { month: "7月", days: 31 },
  { month: "8月", days: 30 },
  { month: "9月", days: 29 },
  { month: "10月", days: 31 },
  { month: "11月", days: 28 },
  { month: "12月", days: 25 },
]

const milestones = [
  { days: 7, title: "坚持一周", achieved: true, date: "2023-03-10" },
  { days: 30, title: "坚持一月", achieved: true, date: "2023-04-02" },
  { days: 100, title: "百日达成", achieved: true, date: "2023-06-11" },
  { days: 365, title: "全年坚持", achieved: true, date: "2024-03-02" },
  { days: 500, title: "五百天", achieved: false, date: null },
]

const currentStreak = 45
const longestStreak = 78

export default function DaysStatsPage() {
  const totalDays = 365
  const maxDays = Math.max(...monthlyData.map(m => m.days))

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
          <h1 className="text-xl font-bold text-foreground">累计天数</h1>
        </div>
      </header>

      <main className="px-4 py-4 space-y-6">
        {/* Total Days Card */}
        <Card className="border-0 shadow-sm bg-gradient-to-br from-primary/10 to-accent/10">
          <CardContent className="p-6 text-center">
            <div className="inline-flex p-4 rounded-full bg-primary/20 mb-4">
              <Calendar className="h-8 w-8 text-primary" />
            </div>
            <p className="text-5xl font-bold text-foreground">{totalDays}</p>
            <p className="text-muted-foreground mt-2">累计使用天数</p>
          </CardContent>
        </Card>

        {/* Streak Cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <div className="inline-flex p-3 rounded-full bg-orange-100 dark:bg-orange-900/30 mb-3">
                <Flame className="h-5 w-5 text-orange-500" />
              </div>
              <p className="text-2xl font-bold text-foreground">{currentStreak}</p>
              <p className="text-sm text-muted-foreground">当前连续</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <div className="inline-flex p-3 rounded-full bg-purple-100 dark:bg-purple-900/30 mb-3">
                <Award className="h-5 w-5 text-purple-500" />
              </div>
              <p className="text-2xl font-bold text-foreground">{longestStreak}</p>
              <p className="text-sm text-muted-foreground">最长连续</p>
            </CardContent>
          </Card>
        </div>

        {/* Monthly Chart */}
        <section>
          <h2 className="font-semibold text-foreground mb-3">月度统计</h2>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-end justify-between h-40 gap-2">
                {monthlyData.map((item) => (
                  <div key={item.month} className="flex-1 flex flex-col items-center gap-2">
                    <div 
                      className="w-full bg-primary/80 rounded-t-sm transition-all hover:bg-primary"
                      style={{ height: `${(item.days / maxDays) * 100}%` }}
                    />
                    <span className="text-xs text-muted-foreground">{item.month.slice(0, 1)}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                <div className="text-center">
                  <p className="text-lg font-bold">{monthlyData.reduce((a, b) => a + b.days, 0)}</p>
                  <p className="text-xs text-muted-foreground">年度总天数</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold">{Math.round(monthlyData.reduce((a, b) => a + b.days, 0) / 12)}</p>
                  <p className="text-xs text-muted-foreground">月均天数</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold">91%</p>
                  <p className="text-xs text-muted-foreground">达成率</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Milestones */}
        <section>
          <h2 className="font-semibold text-foreground mb-3">里程碑</h2>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-0 divide-y divide-border">
              {milestones.map((milestone) => (
                <div 
                  key={milestone.days}
                  className={`flex items-center gap-4 p-4 ${!milestone.achieved ? 'opacity-50' : ''}`}
                >
                  <div className={`p-2 rounded-full ${milestone.achieved ? 'bg-green-100 dark:bg-green-900/30' : 'bg-secondary'}`}>
                    <TrendingUp className={`h-5 w-5 ${milestone.achieved ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}`} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{milestone.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {milestone.achieved ? `达成于 ${milestone.date}` : `还需 ${milestone.days - totalDays} 天`}
                    </p>
                  </div>
                  <span className="text-lg font-bold text-muted-foreground">{milestone.days}天</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
