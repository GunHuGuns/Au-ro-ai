"use client"

import { User, LogIn } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import Link from "next/link"

interface LoginPromptProps {
  title?: string
  description?: string
  showCard?: boolean
  // 弹窗模式
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function LoginPrompt({ 
  title = "登录后查看更多内容",
  description = "登录后可以同步数据、管理设备、参与活动等",
  showCard = true,
  open,
  onOpenChange,
}: LoginPromptProps) {
  // 弹窗模式
  if (open !== undefined && onOpenChange) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-center">{title}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center text-center py-4">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <LogIn className="h-8 w-8 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground mb-6 max-w-xs">
              {description}
            </p>
            <div className="flex gap-3 w-full">
              <Link href="/login" className="flex-1" onClick={() => onOpenChange(false)}>
                <Button className="w-full">立即登录</Button>
              </Link>
              <Link href="/register" className="flex-1" onClick={() => onOpenChange(false)}>
                <Button variant="outline" className="w-full">注册账号</Button>
              </Link>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  const content = (
    <div className="flex flex-col items-center text-center py-8">
      <div className="h-20 w-20 rounded-full bg-secondary flex items-center justify-center mb-4">
        <User className="h-10 w-10 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-6 max-w-xs">
        {description}
      </p>
      <div className="flex gap-3">
        <Link href="/login">
          <Button>
            <LogIn className="h-4 w-4 mr-2" />
            立即登录
          </Button>
        </Link>
        <Link href="/register">
          <Button variant="outline">
            注册账号
          </Button>
        </Link>
      </div>
    </div>
  )

  if (showCard) {
    return (
      <Card className="border-0 shadow-sm">
        <CardContent className="p-4">
          {content}
        </CardContent>
      </Card>
    )
  }

  return content
}

// 未登录时的个人中心头部
export function GuestProfileHeader() {
  return (
    <Card className="border-0 shadow-sm overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 rounded-full bg-secondary flex items-center justify-center">
            <User className="h-10 w-10 text-muted-foreground" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-card-foreground">未登录</h2>
            <p className="text-sm text-muted-foreground mt-1">
              登录后享受更多功能
            </p>
            <div className="flex gap-2 mt-3">
              <Link href="/login">
                <Button size="sm">登录</Button>
              </Link>
              <Link href="/register">
                <Button size="sm" variant="outline">注册</Button>
              </Link>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// 未登录时的功能限制提示
export function FeatureLockedOverlay({ 
  featureName = "此功能",
  onClose 
}: { 
  featureName?: string
  onClose?: () => void 
}) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <LogIn className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">需要登录</h3>
            <p className="text-sm text-muted-foreground mb-6">
              {featureName}需要登录后才能使用
            </p>
            <div className="flex gap-3 w-full">
              <Link href="/login" className="flex-1">
                <Button className="w-full">立即登录</Button>
              </Link>
              {onClose && (
                <Button variant="outline" onClick={onClose} className="flex-1">
                  取消
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// 空状态组件
export function EmptyState({ 
  icon: Icon = User,
  title,
  description,
  action
}: {
  icon?: React.ComponentType<{ className?: string }>
  title: string
  description: string
  action?: {
    label: string
    href?: string
    onClick?: () => void
  }
}) {
  return (
    <div className="flex flex-col items-center text-center py-12">
      <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center mb-4">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-6 max-w-xs">
        {description}
      </p>
      {action && (
        action.href ? (
          <Link href={action.href}>
            <Button>{action.label}</Button>
          </Link>
        ) : (
          <Button onClick={action.onClick}>{action.label}</Button>
        )
      )}
    </div>
  )
}
