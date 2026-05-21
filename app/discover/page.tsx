"use client"

import { useState } from "react"
import { 
  Search, 
  Bell,
  ChevronRight,
  Play,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  TrendingUp,
  Award,
  Zap,
  Users,
  Calendar,
  MapPin,
  Clock,
  Filter
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { BottomNav } from "@/components/bottom-nav"
import Link from "next/link"

const categories = [
  { id: "all", name: "推荐", active: true },
  { id: "health", name: "健康知识" },
  { id: "sports", name: "运动教程" },
  { id: "nutrition", name: "营养饮食" },
  { id: "sleep", name: "睡眠改善" },
  { id: "meditation", name: "冥想放松" },
]

const featuredBanners = [
  {
    id: 1,
    title: "春季健康计划",
    subtitle: "唤醒身体活力",
    image: "/api/placeholder/400/200",
    color: "from-green-500 to-emerald-600",
  },
  {
    id: 2,
    title: "挑战21天早起",
    subtitle: "养成好习惯",
    image: "/api/placeholder/400/200",
    color: "from-orange-500 to-red-500",
  },
  {
    id: 3,
    title: "科学减脂指南",
    subtitle: "专业教练指导",
    image: "/api/placeholder/400/200",
    color: "from-blue-500 to-purple-600",
  },
]

const hotActivities = [
  {
    id: 1,
    title: "全国健步走挑战赛",
    participants: 128456,
    endDate: "2024-04-30",
    prize: "运动手表",
    image: "/api/placeholder/100/100",
    joined: true,
  },
  {
    id: 2,
    title: "春日跑步打卡",
    participants: 56789,
    endDate: "2024-05-15",
    prize: "运动装备礼包",
    image: "/api/placeholder/100/100",
    joined: false,
  },
  {
    id: 3,
    title: "睡眠质量提升计划",
    participants: 34567,
    endDate: "2024-04-20",
    prize: "智能枕头",
    image: "/api/placeholder/100/100",
    joined: false,
  },
]

const articles = [
  {
    id: 1,
    title: "每天走10000步真的科学吗？运动医学专家这样说",
    author: "健康研究所",
    readTime: "5分钟",
    likes: 2345,
    comments: 128,
    image: "/api/placeholder/120/80",
    category: "健康知识",
  },
  {
    id: 2,
    title: "HIIT训练入门指南：高效燃脂的秘密",
    author: "运动达人李教练",
    readTime: "8分钟",
    likes: 5678,
    comments: 342,
    image: "/api/placeholder/120/80",
    category: "运动教程",
  },
  {
    id: 3,
    title: "睡前这5个习惯，让你的睡眠质量提升50%",
    author: "睡眠医学中心",
    readTime: "4分钟",
    likes: 8901,
    comments: 567,
    image: "/api/placeholder/120/80",
    category: "睡眠改善",
  },
  {
    id: 4,
    title: "运动后该吃什么？营养师的黄金恢复餐单",
    author: "营养师小王",
    readTime: "6分钟",
    likes: 3456,
    comments: 234,
    image: "/api/placeholder/120/80",
    category: "营养饮食",
  },
]

const videoLessons = [
  {
    id: 1,
    title: "10分钟晨间拉伸",
    instructor: "瑜伽导师小美",
    duration: "10:25",
    views: 125000,
    thumbnail: "/api/placeholder/200/120",
  },
  {
    id: 2,
    title: "办公室颈椎操",
    instructor: "康复治疗师",
    duration: "8:30",
    views: 89000,
    thumbnail: "/api/placeholder/200/120",
  },
  {
    id: 3,
    title: "睡前冥想放松",
    instructor: "冥想大师",
    duration: "15:00",
    views: 156000,
    thumbnail: "/api/placeholder/200/120",
  },
]

const communityGroups = [
  { id: 1, name: "跑步爱好者", members: 12580, icon: "🏃" },
  { id: 2, name: "健身打卡群", members: 8960, icon: "💪" },
  { id: 3, name: "减脂交流", members: 15680, icon: "🔥" },
  { id: 4, name: "早起打卡", members: 6780, icon: "🌅" },
]

export default function DiscoverPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [currentBanner, setCurrentBanner] = useState(0)

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="搜索健康知识、运动教程..." 
                className="pl-10 bg-secondary border-0"
              />
            </div>
            <Link href="/notifications">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Categories */}
        <div className="px-4 pb-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="px-4 py-4 space-y-6">
        {/* Featured Banner */}
        <section>
          <div className="relative rounded-2xl overflow-hidden">
            <div className={`bg-gradient-to-r ${featuredBanners[currentBanner].color} p-6 h-40`}>
              <div className="relative z-10">
                <p className="text-white/80 text-sm">{featuredBanners[currentBanner].subtitle}</p>
                <h2 className="text-2xl font-bold text-white mt-1">
                  {featuredBanners[currentBanner].title}
                </h2>
                <Button size="sm" className="mt-4 bg-white text-gray-900 hover:bg-white/90">
                  立即参与
                </Button>
              </div>
            </div>
            <div className="absolute bottom-3 right-3 flex gap-1.5">
              {featuredBanners.map((_, idx) => (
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

        {/* Quick Actions */}
        <section className="grid grid-cols-4 gap-4">
          {[
            { icon: TrendingUp, label: "排行榜", color: "text-orange-500", bg: "bg-orange-50 dark:bg-orange-950" },
            { icon: Award, label: "挑战赛", color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-950" },
            { icon: Users, label: "社区", color: "text-green-500", bg: "bg-green-50 dark:bg-green-950" },
            { icon: Calendar, label: "活动", color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-950" },
          ].map((item) => (
            <button key={item.label} className="flex flex-col items-center gap-2">
              <div className={`p-3 rounded-2xl ${item.bg}`}>
                <item.icon className={`h-6 w-6 ${item.color}`} />
              </div>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </section>

        {/* Hot Activities */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground flex items-center gap-2">
              <Zap className="h-5 w-5 text-orange-500" />
              热门活动
            </h2>
            <Link href="#" className="text-sm text-primary flex items-center gap-1">
              更多 <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {hotActivities.map((activity) => (
              <Card key={activity.id} className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <Award className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium truncate">{activity.title}</h3>
                      <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Users className="h-3.5 w-3.5" />
                          {(activity.participants / 1000).toFixed(1)}k
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {activity.endDate}
                        </span>
                      </div>
                      <p className="text-xs text-primary mt-1">奖品：{activity.prize}</p>
                    </div>
                    <Button 
                      size="sm" 
                      variant={activity.joined ? "outline" : "default"}
                      className="shrink-0"
                    >
                      {activity.joined ? "已参与" : "参与"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Video Lessons */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground">视频课程</h2>
            <Link href="#" className="text-sm text-primary flex items-center gap-1">
              更多 <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide -mx-4 px-4">
            {videoLessons.map((video) => (
              <Card key={video.id} className="border-0 shadow-sm shrink-0 w-48">
                <CardContent className="p-0">
                  <div className="relative h-28 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 rounded-t-xl">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="p-3 rounded-full bg-white/90 dark:bg-black/50">
                        <Play className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded text-xs bg-black/70 text-white">
                      {video.duration}
                    </span>
                  </div>
                  <div className="p-3">
                    <h3 className="font-medium text-sm truncate">{video.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{video.instructor}</p>
                    <p className="text-xs text-muted-foreground">
                      {(video.views / 10000).toFixed(1)}万次观看
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Community Groups */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground">热门社区</h2>
            <Link href="#" className="text-sm text-primary flex items-center gap-1">
              更多 <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {communityGroups.map((group) => (
              <Card key={group.id} className="border-0 shadow-sm">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{group.icon}</span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm truncate">{group.name}</h3>
                      <p className="text-xs text-muted-foreground">{group.members}人</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Articles Feed */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground">精选文章</h2>
            <Button variant="ghost" size="sm" className="h-8">
              <Filter className="h-4 w-4 mr-1" />
              筛选
            </Button>
          </div>
          <div className="space-y-4">
            {articles.map((article) => (
              <Card key={article.id} className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                        {article.category}
                      </span>
                      <h3 className="font-medium mt-2 line-clamp-2">{article.title}</h3>
                      <div className="flex items-center gap-3 mt-3 text-sm text-muted-foreground">
                        <span>{article.author}</span>
                        <span>{article.readTime}</span>
                      </div>
                      <div className="flex items-center gap-4 mt-2">
                        <button className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                          <Heart className="h-4 w-4" />
                          <span className="text-xs">{article.likes}</span>
                        </button>
                        <button className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                          <MessageCircle className="h-4 w-4" />
                          <span className="text-xs">{article.comments}</span>
                        </button>
                        <button className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                          <Bookmark className="h-4 w-4" />
                        </button>
                        <button className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors ml-auto">
                          <Share2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div className="h-20 w-20 rounded-xl bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 shrink-0" />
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
