"use client"

import { createContext, useContext, useState, ReactNode } from "react"

interface TranslateQuota {
  freeMinutesUsed: number // 本月已使用分钟数
  freeMinutesTotal: number // 每月免费总分钟数 (300分钟 = 5小时)
  paidMinutesRemaining: number // 付费购买的剩余分钟数
  lastResetDate: string // 上次重置日期
}

interface TranslateContextType {
  quota: TranslateQuota
  getRemainingFreeMinutes: () => number
  getTotalRemainingMinutes: () => number
  useMinutes: (minutes: number) => boolean
  purchaseMinutes: (minutes: number) => void
  isQuotaExhausted: () => boolean
}

const TranslateContext = createContext<TranslateContextType | undefined>(undefined)

export function TranslateProvider({ children }: { children: ReactNode }) {
  const [quota, setQuota] = useState<TranslateQuota>({
    freeMinutesUsed: 180, // 模拟已使用3小时
    freeMinutesTotal: 300, // 5小时 = 300分钟
    paidMinutesRemaining: 0,
    lastResetDate: new Date().toISOString().slice(0, 7) // 当月
  })

  const getRemainingFreeMinutes = () => {
    return Math.max(0, quota.freeMinutesTotal - quota.freeMinutesUsed)
  }

  const getTotalRemainingMinutes = () => {
    return getRemainingFreeMinutes() + quota.paidMinutesRemaining
  }

  const useMinutes = (minutes: number): boolean => {
    const totalRemaining = getTotalRemainingMinutes()
    if (totalRemaining < minutes) {
      return false
    }

    setQuota(prev => {
      const freeRemaining = prev.freeMinutesTotal - prev.freeMinutesUsed
      if (freeRemaining >= minutes) {
        // 从免费额度扣除
        return { ...prev, freeMinutesUsed: prev.freeMinutesUsed + minutes }
      } else {
        // 免费额度不够，从付费额度扣除
        const fromPaid = minutes - freeRemaining
        return {
          ...prev,
          freeMinutesUsed: prev.freeMinutesTotal,
          paidMinutesRemaining: prev.paidMinutesRemaining - fromPaid
        }
      }
    })
    return true
  }

  const purchaseMinutes = (minutes: number) => {
    setQuota(prev => ({
      ...prev,
      paidMinutesRemaining: prev.paidMinutesRemaining + minutes
    }))
  }

  const isQuotaExhausted = () => {
    return getTotalRemainingMinutes() <= 0
  }

  return (
    <TranslateContext.Provider value={{
      quota,
      getRemainingFreeMinutes,
      getTotalRemainingMinutes,
      useMinutes,
      purchaseMinutes,
      isQuotaExhausted
    }}>
      {children}
    </TranslateContext.Provider>
  )
}

export function useTranslate() {
  const context = useContext(TranslateContext)
  if (context === undefined) {
    throw new Error("useTranslate must be used within a TranslateProvider")
  }
  return context
}
