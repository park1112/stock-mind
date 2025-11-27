'use client'

import { useState, useEffect } from 'react'
import StockMindLayout from '@/components/layout/StockMindLayout'
import { 
  Settings,
  User,
  Bell,
  Palette,
  Globe,
  CreditCard,
  Shield,
  Download,
  Trash2,
  Save,
  CheckCircle2,
  AlertCircle,
  Moon,
  Sun,
  Monitor
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useUserStore } from '@/stores/userStore'
import { useTheme } from 'next-themes'

export default function SettingsPage() {
  const { user, updateUser, updateSettings } = useUserStore()
  const { theme, setTheme } = useTheme()
  const [activeTab, setActiveTab] = useState('profile')
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  
  const [profileData, setProfileData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    username: user?.username || ''
  })

  const [notificationSettings, setNotificationSettings] = useState({
    priceAlerts: true,
    aiAnalysis: true,
    portfolioUpdates: true,
    marketNews: false,
    emailNotifications: true,
    pushNotifications: true
  })

  const [displaySettings, setDisplaySettings] = useState({
    theme: user?.settings.theme || 'dark',
    language: user?.settings.language || 'ko',
    defaultView: user?.settings.defaultView || 'grid',
    showVolume: true,
    showPercentage: true,
    compactMode: false
  })

  const handleSave = async (section: string) => {
    setIsSaving(true)
    setSaveMessage('')
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      if (section === 'profile') {
        updateUser(profileData)
      } else if (section === 'notifications') {
        // Save notification settings
      } else if (section === 'display') {
        updateSettings({
          theme: displaySettings.theme as any,
          language: displaySettings.language as any,
          defaultView: displaySettings.defaultView as any
        })
        setTheme(displaySettings.theme)
      }
      
      setSaveMessage('설정이 저장되었습니다.')
      setTimeout(() => setSaveMessage(''), 3000)
    } catch (error) {
      setSaveMessage('저장에 실패했습니다.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDeleteAccount = async () => {
    if (confirm('정말로 계정을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
      // Handle account deletion
      alert('계정 삭제 기능은 개발 중입니다.')
    }
  }

  const tabs = [
    { id: 'profile', name: '프로필', icon: User },
    { id: 'notifications', name: '알림', icon: Bell },
    { id: 'display', name: '화면', icon: Palette },
    { id: 'billing', name: '결제', icon: CreditCard },
    { id: 'security', name: '보안', icon: Shield },
    { id: 'data', name: '데이터', icon: Download }
  ]

  return (
    <StockMindLayout>
      <div className="min-h-screen bg-neutral-950">
        {/* Header */}
        <div className="border-b border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                  <Settings className="h-8 w-8 text-primary" />
                  설정
                </h1>
                <p className="text-neutral-400 mt-2">
                  계정 및 환경 설정을 관리하세요
                </p>
              </div>
              
              {saveMessage && (
                <div className={cn(
                  "px-4 py-2 rounded-lg flex items-center gap-2",
                  saveMessage.includes('실패') 
                    ? "bg-bearish/10 text-bearish border border-bearish/30"
                    : "bg-bullish/10 text-bullish border border-bullish/30"
                )}>
                  {saveMessage.includes('실패') ? (
                    <AlertCircle className="h-4 w-4" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4" />
                  )}
                  <span className="text-sm">{saveMessage}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <nav className="space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors",
                        activeTab === tab.id
                          ? "bg-primary/20 text-primary"
                          : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                      {tab.name}
                    </button>
                  )
                })}
              </nav>
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                  <h2 className="text-xl font-semibold text-white mb-6">프로필 설정</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center">
                        <User className="h-8 w-8 text-primary" />
                      </div>
                      <div>
                        <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                          사진 변경
                        </button>
                        <p className="text-sm text-neutral-400 mt-2">
JPG, PNG 파일. 최대 2MB</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-neutral-300 mb-2">
                          이름
                        </label>
                        <input
                          type="text"
                          value={profileData.fullName}
                          onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })}
                          className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-primary"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-neutral-300 mb-2">
                          사용자명
                        </label>
                        <input
                          type="text"
                          value={profileData.username}
                          onChange={(e) => setProfileData({ ...profileData, username: e.target.value })}
                          className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-primary"
                        />
                      </div>
                      
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-neutral-300 mb-2">
                          이메일
                        </label>
                        <input
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                          className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-primary"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={() => handleSave('profile')}
                        disabled={isSaving}
                        className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2"
                      >
                        <Save className="h-4 w-4" />
                        {isSaving ? '저장 중...' : '저장'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Notifications Tab */}
              {activeTab === 'notifications' && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                  <h2 className="text-xl font-semibold text-white mb-6">알림 설정</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium text-white mb-4">푸시 알림</h3>
                      <div className="space-y-4">
                        {[
                          { key: 'priceAlerts', label: '가격 알림', desc: '설정한 목표가 도달 시' },
                          { key: 'aiAnalysis', label: 'AI 분석 업데이트', desc: '새로운 AI 분석 결과가 나왔을 때' },
                          { key: 'portfolioUpdates', label: '포트폴리오 업데이트', desc: '포트폴리오 수익률 주요 변동 시' },
                          { key: 'marketNews', label: '시장 뉴스', desc: '주요 시장 뉴스 및 이벤트' }
                        ].map((item) => (
                          <div key={item.key} className="flex items-center justify-between py-3 border-b border-neutral-800 last:border-0">
                            <div>
                              <div className="text-white font-medium">{item.label}</div>
                              <div className="text-sm text-neutral-400">{item.desc}</div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={notificationSettings[item.key as keyof typeof notificationSettings]}
                                onChange={(e) => setNotificationSettings({ 
                                  ...notificationSettings, 
                                  [item.key]: e.target.checked 
                                })}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-neutral-700 rounded-full peer peer-checked:bg-primary peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all" />
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium text-white mb-4">전송 방식</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between py-3">
                          <div>
                            <div className="text-white font-medium">이메일 알림</div>
                            <div className="text-sm text-neutral-400">이메일로 알림 받기</div>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={notificationSettings.emailNotifications}
                              onChange={(e) => setNotificationSettings({ 
                                ...notificationSettings, 
                                emailNotifications: e.target.checked 
                              })}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-neutral-700 rounded-full peer peer-checked:bg-primary peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all" />
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={() => handleSave('notifications')}
                        disabled={isSaving}
                        className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2"
                      >
                        <Save className="h-4 w-4" />
                        {isSaving ? '저장 중...' : '저장'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Display Tab */}
              {activeTab === 'display' && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                  <h2 className="text-xl font-semibold text-white mb-6">화면 설정</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-3">
                        테마
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { value: 'light', label: '밝음', icon: Sun },
                          { value: 'dark', label: '어두움', icon: Moon },
                          { value: 'system', label: '시스템', icon: Monitor }
                        ].map((item) => {
                          const Icon = item.icon
                          return (
                            <button
                              key={item.value}
                              onClick={() => setDisplaySettings({ ...displaySettings, theme: item.value as "dark" | "light" | "system" })}
                              className={cn(
                                "p-4 border rounded-lg flex flex-col items-center gap-2 transition-colors",
                                displaySettings.theme === item.value
                                  ? "border-primary bg-primary/10 text-primary"
                                  : "border-neutral-700 text-neutral-400 hover:border-neutral-600"
                              )}
                            >
                              <Icon className="h-6 w-6" />
                              <span className="text-sm font-medium">{item.label}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-3">
                        언어
                      </label>
                      <select
                        value={displaySettings.language}
                        onChange={(e) => setDisplaySettings({ ...displaySettings, language: e.target.value as "ko" | "en" })}
                        className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-primary"
                      >
                        <option value="ko">한국어</option>
                        <option value="en">English</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-3">
                        기본 보기
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { value: 'grid', label: '그리드 보기' },
                          { value: 'list', label: '목록 보기' }
                        ].map((item) => (
                          <button
                            key={item.value}
                            onClick={() => setDisplaySettings({ ...displaySettings, defaultView: item.value as "list" | "grid" })}
                            className={cn(
                              "p-4 border rounded-lg text-center transition-colors",
                              displaySettings.defaultView === item.value
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-neutral-700 text-neutral-400 hover:border-neutral-600"
                            )}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-medium text-white">차트 옵션</h3>
                      {[
                        { key: 'showVolume', label: '거래량 표시' },
                        { key: 'showPercentage', label: '변동률 표시' },
                        { key: 'compactMode', label: '컴팩트 모드' }
                      ].map((item) => (
                        <div key={item.key} className="flex items-center justify-between py-2">
                          <span className="text-white">{item.label}</span>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={displaySettings[item.key as keyof typeof displaySettings] as boolean}
                              onChange={(e) => setDisplaySettings({ 
                                ...displaySettings, 
                                [item.key]: e.target.checked 
                              })}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-neutral-700 rounded-full peer peer-checked:bg-primary peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all" />
                          </label>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={() => handleSave('display')}
                        disabled={isSaving}
                        className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2"
                      >
                        <Save className="h-4 w-4" />
                        {isSaving ? '저장 중...' : '저장'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Billing Tab */}
              {activeTab === 'billing' && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                  <h2 className="text-xl font-semibold text-white mb-6">결제 및 구독</h2>
                  
                  <div className="space-y-6">
                    <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white font-medium">현재 플랜</span>
                        <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">
                          {user?.subscriptionTier === 'free' ? '무료' : 
                           user?.subscriptionTier === 'pro' ? 'Pro' : 
                           user?.subscriptionTier === 'premium' ? 'Premium' : 'Enterprise'}
                        </span>
                      </div>
                      <p className="text-neutral-400 text-sm">
                        {user?.subscriptionTier === 'free' 
                          ? '월 5회 AI 분석, 기본 알림'
                          : '무제한 AI 분석, 고급 기능 이용 가능'
                        }
                      </p>
                    </div>

                    {user?.subscriptionTier === 'free' && (
                      <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/30 rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-white mb-2">Pro 플랜으로 업그레이드</h3>
                        <p className="text-neutral-300 mb-4">
                          무제한 AI 분석, 실시간 알림, 고급 차트를 이용하세요
                        </p>
                        <button className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                          지금 업그레이드
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Security Tab */}
              {activeTab === 'security' && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                  <h2 className="text-xl font-semibold text-white mb-6">보안 설정</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium text-white mb-4">비밀번호</h3>
                      <button className="px-4 py-2 bg-neutral-800 text-white rounded-lg hover:bg-neutral-700 transition-colors">
                        비밀번호 변경
                      </button>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium text-white mb-4">로그인 세션</h3>
                      <p className="text-neutral-400 text-sm mb-4">
                        다른 기기에서 로그인된 모든 세션에서 로그아웃합니다.
                      </p>
                      <button className="px-4 py-2 bg-bearish text-white rounded-lg hover:bg-bearish/90 transition-colors">
                        모든 기기에서 로그아웃
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Data Tab */}
              {activeTab === 'data' && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                  <h2 className="text-xl font-semibold text-white mb-6">데이터 관리</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium text-white mb-4">내 데이터 내보내기</h3>
                      <p className="text-neutral-400 text-sm mb-4">
                        계정 정보, 포트폴리오, 거래 내역 등을 JSON 형식으로 내보냅니다.
                      </p>
                      <button className="px-4 py-2 bg-neutral-800 text-white rounded-lg hover:bg-neutral-700 transition-colors flex items-center gap-2">
                        <Download className="h-4 w-4" />
                        데이터 내보내기
                      </button>
                    </div>

                    <div className="border-t border-neutral-800 pt-6">
                      <h3 className="text-lg font-medium text-bearish mb-4">위험 구역</h3>
                      
                      <div className="bg-bearish/10 border border-bearish/30 rounded-lg p-4 mb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertCircle className="h-5 w-5 text-bearish" />
                          <span className="text-bearish font-medium">계정 삭제</span>
                        </div>
                        <p className="text-bearish text-sm mb-4">
                          계정을 삭제하면 모든 데이터가 영구적으로 삭제됩니다. 이 작업은 되돌릴 수 없습니다.
                        </p>
                        <button
                          onClick={handleDeleteAccount}
                          className="px-4 py-2 bg-bearish text-white rounded-lg hover:bg-bearish/90 transition-colors flex items-center gap-2"
                        >
                          <Trash2 className="h-4 w-4" />
                          계정 삭제
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </StockMindLayout>
  )
}