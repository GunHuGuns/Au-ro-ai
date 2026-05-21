"use client"

import { ArrowLeft, Award, Trophy, Star, Medal, Zap, Target, Flame, Crown, Heart, Footprints, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const achievementCategories = [
  {
    id: "steps",
    name: "步数达人",
    icon: Footprints,
    color: "bg-green-500",
    achievements: [
      { id: 1, name: "初出茅庐", desc: "累计步数达到10,000步", achieved: true, date: "2023-03-05", points: 10 },
      { id: 2, name: "脚踏实地", desc: "累计步数达到100,000步", achieved: true, date: "2023-03-20", points: 50 },
      { id: 3, name: "健步如飞", desc: "累计步数达到1,000,000步", achieved: true, date: "2023-09-15", points: 200 },
      { id: 4, name: "步行达人", desc: "累计步数达到5,000,000步", achieved: false, progress: 49, points: 500 },
    ]
  },
  {
    id: "streak",
    name: "坚持不懈",
    icon: Flame,
    color: "bg-orange-500",
    achievements: [
      { id: 5, name: "初心者", desc: "连续使用7天", achieved: true, date: "2023-03-10", points: 20 },
      { id: 6, name: "习惯养成", desc: "连续使用30天", achieved: true, date: "2023-04-02", points: 100 },
      { id: 7, name: "毅力惊人", desc: "连续使用100天", achieved: true, date: "2023-06-11", points: 300 },
      { id: 8, name: "铁人意志", desc: "连续使用365天", achieved: false, progress: 78, points: 1000 },
    ]
  },
  {
    id: "sports",
    name: "运动健将",
    icon: Target,
    color: "bg-blue-500",
    achievements: [
      { id: 9, name: "运动新手", desc: "完成10次运动记录", achieved: true, date: "2023-03-25", points: 30 },
      { id: 10, name: "运动爱好者", desc: "完成50次运动记录", achieved: true, date: "2023-07-10", points: 100 },
      { id: 11, name: "运动达人", desc: "完成200次运动记录", achieved: true, date: "2024-01-05", points: 300 },
      { id: 12, name: "运动狂人", desc: "完成500次运动记录", achieved: false, progress: 45, points: 800 },
    ]
  },
  {
    id: "sleep",
    name: "睡眠管家",
    icon: Moon,
    color: "bg-purple-500",
    achievements: [
      { id: 13, name: "早睡早起", desc: "连续7天在11点前入睡", achieved: true, date: "2023-04-15", points: 50 },
      { id: 14, name: "睡眠规律", desc: "连续30天保持规律作息", achieved: true, date: "2023-06-01", points: 150 },
      { id: 15, name: "睡眠大师", desc: "累计优质睡眠100晚", achieved: false, progress: 82, points: 400 },
    ]
  },
  {
    id: "health",
    name: "健康守护",
    icon: Heart,
    color: "bg-red-500",
    achievements: [
      { id: 16, name: "心率监测", desc: "完成100次心率测量", achieved: true, date: "2023-05-20", points: 40 },
      { id: 17, name: "血氧达人", desc: "完成50次血氧测量", achieved: true, date: "2023-08-10", points: 60 },
      { id: 18, name: "健康档案", desc: "完善所有健康信息", achieved: true, date: "2023-03-08", points: 30 },
    ]
  },
]

const totalPoints = 1840
const totalAchievements = 28
const unlockedAchievements = 15
const currentLevel = 8

export default function AchievementsStatsPage() {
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
          <h1 className="text-xl font-bold text-foreground">获得成就</h1>
        </div>
      </header>

      <main className="px-4 py-4 space-y-6">
        {/* Summary Card */}
        <Card className="border-0 shadow-sm bg-gradient-to-br from-yellow-500/10 to-orange-500/10">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                <div className="h-20 w-20 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                  <Crown className="h-10 w-10 text-white" />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-full">
                  Lv.{currentLevel}
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold">健康达人</h2>
                <p className="text-muted-foreground">已解锁 {unlockedAchievements}/{totalAchievements} 个成就</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 rounded-xl bg-background/50">
                <Trophy className="h-5 w-5 mx-auto mb-1 text-yellow-500" />
                <p className="text-lg font-bold">{unlockedAchievements}</p>
                <p className="text-xs text-muted-foreground">已解锁</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-background/50">
                <Star className="h-5 w-5 mx-auto mb-1 text-purple-500" />
                <p className="text-lg font-bold">{totalPoints}</p>
                <p className="text-xs text-muted-foreground">成就点数</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-background/50">
                <Zap className="h-5 w-5 mx-auto mb-1 text-blue-500" />
                <p className="text-lg font-bold">54%</p>
                <p className="text-xs text-muted-foreground">完成度</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Level Progress */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">等级进度</span>
              <span className="text-sm text-muted-foreground">Lv.{currentLevel} → Lv.{currentLevel + 1}</span>
            </div>
            <div className="w-full h-3 bg-secondary rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full" 
                style={{ width: '65%' }} 
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">还需 350 点数升级</p>
          </CardContent>
        </Card>

        {/* Achievement Categories */}
        {achievementCategories.map((category) => (
          <section key={category.id}>
            <div className="flex items-center gap-2 mb-3">
              <div className={`p-1.5 rounded-lg ${category.color}`}>
                <category.icon className="h-4 w-4 text-white" />
              </div>
              <h2 className="font-semibold text-foreground">{category.name}</h2>
              <span className="text-xs text-muted-foreground ml-auto">
                {category.achievements.filter(a => a.achieved).length}/{category.achievements.length}
              </span>
            </div>
            <Card className="border-0 shadow-sm">
              <CardContent className="p-0 divide-y divide-border">
                {category.achievements.map((achievement) => (
                  <div 
                    key={achievement.id}
                    className={`flex items-center gap-4 p-4 ${!achievement.achieved ? 'opacity-60' : ''}`}
                  >
                    <div className={`p-2 rounded-full ${achievement.achieved ? 'bg-yellow-100 dark:bg-yellow-900/30' : 'bg-secondary'}`}>
                      {achievement.achieved ? (
                        <Medal className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                      ) : (
                        <Award className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-medium truncate">{achievement.name}</p>
                        <span className="text-xs px-1.5 py-0.5 rounded bg-primary/10 text-primary">
                          +{achievement.points}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{achievement.desc}</p>
                      {!achievement.achieved && achievement.progress && (
                        <div className="mt-2">
                          <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary rounded-full" 
                              style={{ width: `${achievement.progress}%` }} 
                            />
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">{achievement.progress}%</p>
                        </div>
                      )}
                    </div>
                    {achievement.achieved && (
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {achievement.date}
                      </span>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>
        ))}

        {/* Rare Achievements */}
        <section>
          <h2 className="font-semibold text-foreground mb-3">稀有成就</h2>
          <Card className="border-0 shadow-sm bg-gradient-to-br from-purple-500/10 to-pink-500/10">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-gradient-to-br from-purple-500 to-pink-500">
                  <Star className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">神秘成就</p>
                  <p className="text-sm text-muted-foreground">完成特定隐藏条件解锁</p>
                </div>
                <span className="text-2xl">???</span>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
