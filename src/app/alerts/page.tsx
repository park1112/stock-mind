'use client'

import { useState } from 'react'
import StockMindLayout from '@/components/layout/StockMindLayout'
import { 
  Bell,
  Plus,
  Trash2,
  Edit3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Percent,
  Activity,
  Check,
  X,
  Clock,
  AlertCircle
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatCurrency, formatPercent, formatDate, getRelativeTime } from '@/lib/utils'
import { useUserStore } from '@/stores/userStore'

type AlertType = 'price_above' | 'price_below' | 'percent_change' | 'volume_spike' | 'ai_signal'
type AlertStatus = 'active' | 'triggered' | 'expired'

interface Alert {
  id: string
  ticker: string
  companyName: string
  type: AlertType
  condition: string
  thresholdValue: number
  currentValue: number
  status: AlertStatus
  createdAt: string
  triggeredAt?: string
  note?: string
}

export default function AlertsPage() {
  const { user } = useUserStore()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedType, setSelectedType] = useState<'all' | 'active' | 'triggered'>('all')
  
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      ticker: 'NVDA',
      companyName: 'NVIDIA Corporation',
      type: 'price_above',
      condition: '가격이 $900 이상',
      thresholdValue: 900,
      currentValue: 875.28,
      status: 'active',
      createdAt: '2024-01-20T10:00:00',
      note: '목표가 도달 시 매도 고려'
    },
    {
      id: '2',
      ticker: 'AAPL',
      companyName: 'Apple Inc.',
      type: 'price_below',
      condition: '가격이 $190 이하',
      thresholdValue: 190,
      currentValue: 195.89,
      status: 'active',
      createdAt: '2024-01-18T14:00:00',
      note: '매수 기회'
    },
    {
      id: '3',
      ticker: 'TSLA',
      companyName: 'Tesla Inc.',
      type: 'percent_change',
      condition: '일간 변동률 5% 이상',
      thresholdValue: 5,
      currentValue: 7.03,
      status: 'triggered',
      createdAt: '2024-01-15T09:00:00',
      triggeredAt: '2024-01-20T11:30:00'
    },
    {
      id: '4',
      ticker: 'MSFT',
      companyName: 'Microsoft Corporation',
      type: 'ai_signal',
      condition: 'AI 점수 8.5 이상',
      thresholdValue: 8.5,
      currentValue: 8.5,
      status: 'triggered',
      createdAt: '2024-01-12T08:00:00',
      triggeredAt: '2024-01-20T09:15:00'
    },
    {
      id: '5',
      ticker: 'AMD',
      companyName: 'Advanced Micro Devices',
      type: 'volume_spike',
      condition: '거래량 50% 증가',
      thresholdValue: 50,
      currentValue: 35,
      status: 'active',
      createdAt: '2024-01-10T15:00:00'
    }
  ])

  const filteredAlerts = alerts.filter(alert => {
    if (selectedType === 'active') return alert.status === 'active'
    if (selectedType === 'triggered') return alert.status === 'triggered'
    return true
  })

  const handleDeleteAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id))
  }

  const handleToggleAlert = (id: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id 
        ? { ...alert, status: alert.status === 'active' ? 'expired' as AlertStatus : 'active' as AlertStatus }
        : alert
    ))
  }

  const getAlertIcon = (type: AlertType) => {
    switch (type) {
      case 'price_above': return <TrendingUp className="h-4 w-4" />
      case 'price_below': return <TrendingDown className="h-4 w-4" />
      case 'percent_change': return <Percent className="h-4 w-4" />
      case 'volume_spike': return <Activity className="h-4 w-4" />
      case 'ai_signal': return <AlertCircle className="h-4 w-4" />
      default: return <Bell className="h-4 w-4" />
    }
  }

  const getAlertTypeLabel = (type: AlertType) => {
    switch (type) {
      case 'price_above': return '가격 상승'
      case 'price_below': return '가격 하락'
      case 'percent_change': return '변동률'
      case 'volume_spike': return '거래량 급증'
      case 'ai_signal': return 'AI 신호'
      default: return type
    }
  }

  const activeAlerts = alerts.filter(a => a.status === 'active').length
  const triggeredAlerts = alerts.filter(a => a.status === 'triggered').length

  return (
    <StockMindLayout>
      <div className="min-h-screen bg-neutral-950">
        {/* Header */}
        <div className="border-b border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                  <Bell className="h-8 w-8 text-warning" />
                  가격 알림
                </h1>
                <p className="text-neutral-400 mt-2">
                  주식 가격 변동 및 AI 신호를 실시간으로 알려드립니다
                </p>
              </div>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center gap-2"
              >
                <Plus className="h-5 w-5" />
                알림 추가
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-400">전체 알림</span>
                <Bell className="h-4 w-4 text-neutral-500" />
              </div>
              <div className="text-2xl font-bold text-white">{alerts.length}</div>
            </div>
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-400">활성 알림</span>
                <Clock className="h-4 w-4 text-primary" />
              </div>
              <div className="text-2xl font-bold text-primary">{activeAlerts}</div>
            </div>
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-400">트리거됨</span>
                <AlertCircle className="h-4 w-4 text-warning" />
              </div>
              <div className="text-2xl font-bold text-warning">{triggeredAlerts}</div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedType('all')}
              className={cn(
                "px-4 py-2 rounded-lg font-medium transition-colors",
                selectedType === 'all'
                  ? "bg-primary text-white"
                  : "bg-neutral-900 text-neutral-400 hover:text-white"
              )}
            >
              전체
            </button>
            <button
              onClick={() => setSelectedType('active')}
              className={cn(
                "px-4 py-2 rounded-lg font-medium transition-colors",
                selectedType === 'active'
                  ? "bg-primary text-white"
                  : "bg-neutral-900 text-neutral-400 hover:text-white"
              )}
            >
              활성
            </button>
            <button
              onClick={() => setSelectedType('triggered')}
              className={cn(
                "px-4 py-2 rounded-lg font-medium transition-colors",
                selectedType === 'triggered'
                  ? "bg-warning text-white"
                  : "bg-neutral-900 text-neutral-400 hover:text-white"
              )}
            >
              트리거됨
            </button>
          </div>
        </div>

        {/* Alerts List */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          {filteredAlerts.length === 0 ? (
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-12 text-center">
              <Bell className="h-12 w-12 text-neutral-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                알림이 없습니다
              </h3>
              <p className="text-neutral-400 mb-6">
                새로운 가격 알림을 설정해보세요
              </p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                첫 알림 만들기
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredAlerts.map((alert) => (
                <div 
                  key={alert.id} 
                  className={cn(
                    "bg-neutral-900 border rounded-lg p-6",
                    alert.status === 'triggered' 
                      ? "border-warning/50 bg-warning/5" 
                      : "border-neutral-800"
                  )}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className={cn(
                          "p-2 rounded-lg",
                          alert.status === 'triggered' 
                            ? "bg-warning/20 text-warning" 
                            : "bg-primary/20 text-primary"
                        )}>
                          {getAlertIcon(alert.type)}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">
                            {alert.ticker} - {alert.companyName}
                          </h3>
                          <div className="flex items-center gap-2 text-sm">
                            <span className="text-neutral-400">
                              {getAlertTypeLabel(alert.type)}
                            </span>
                            <span className="text-neutral-600">•</span>
                            <span className="text-neutral-400">
                              {getRelativeTime(alert.createdAt)}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="ml-11">
                        <p className="text-white mb-2">
                          {alert.condition}
                        </p>
                        
                        <div className="flex items-center gap-4 text-sm">
                          <div>
                            <span className="text-neutral-400">목표값: </span>
                            <span className="text-white font-medium">
                              {alert.type.includes('price') ? formatCurrency(alert.thresholdValue) : 
                               alert.type === 'percent_change' || alert.type === 'volume_spike' ? 
                               `${alert.thresholdValue}%` : alert.thresholdValue}
                            </span>
                          </div>
                          <div>
                            <span className="text-neutral-400">현재값: </span>
                            <span className={cn(
                              "font-medium",
                              alert.status === 'triggered' ? "text-warning" : "text-white"
                            )}>
                              {alert.type.includes('price') ? formatCurrency(alert.currentValue) : 
                               alert.type === 'percent_change' || alert.type === 'volume_spike' ? 
                               `${alert.currentValue}%` : alert.currentValue}
                            </span>
                          </div>
                        </div>
                        
                        {alert.note && (
                          <p className="text-sm text-neutral-400 mt-2 italic">
                            "{alert.note}"
                          </p>
                        )}
                        
                        {alert.triggeredAt && (
                          <div className="flex items-center gap-2 mt-2">
                            <Check className="h-4 w-4 text-warning" />
                            <span className="text-sm text-warning">
                              {getRelativeTime(alert.triggeredAt)} 트리거됨
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => handleToggleAlert(alert.id)}
                        className={cn(
                          "p-2 rounded-lg transition-colors",
                          alert.status === 'active'
                            ? "bg-neutral-800 text-neutral-400 hover:text-white"
                            : "bg-warning/20 text-warning"
                        )}
                      >
                        {alert.status === 'active' ? <Clock className="h-4 w-4" /> : <Check className="h-4 w-4" />}
                      </button>
                      <button
                        onClick={() => handleDeleteAlert(alert.id)}
                        className="p-2 bg-neutral-800 text-neutral-400 hover:text-bearish rounded-lg transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pro Feature CTA */}
        {user && user.subscriptionTier === 'free' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <div className="bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30 rounded-lg p-8 text-center">
              <AlertCircle className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">
                무제한 알림 설정
              </h3>
              <p className="text-neutral-300 mb-6">
                Pro 플랜으로 업그레이드하고 무제한 알림을 설정하세요
              </p>
              <button className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Pro 플랜 시작하기
              </button>
            </div>
          </div>
        )}
      </div>
    </StockMindLayout>
  )
}