'use client'

import { ReactNode, useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { 
  TrendingUp, 
  BookmarkIcon, 
  Briefcase, 
  Brain, 
  Bell, 
  BarChart3, 
  Home,
  Menu,
  X,
  Search,
  Settings,
  User,
  LogOut,
  Moon,
  Sun,
  ChevronDown
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { useUserStore } from '@/stores/userStore'
import { useMarketStore } from '@/stores/marketStore'

interface StockMindLayoutProps {
  children: ReactNode
}

const navigation = [
  { name: '홈', href: '/', icon: Home },
  { name: '시장', href: '/market', icon: TrendingUp },
  { name: '관심종목', href: '/watchlist', icon: BookmarkIcon },
  { name: '포트폴리오', href: '/portfolio', icon: Briefcase },
  { name: 'AI 분석', href: '/ai-analysis', icon: Brain },
  { name: '차트', href: '/charts', icon: BarChart3 },
  { name: '알림', href: '/alerts', icon: Bell },
]

const mobileNavigation = [
  { name: '홈', href: '/', icon: Home },
  { name: '시장', href: '/market', icon: TrendingUp },
  { name: 'AI', href: '/ai-analysis', icon: Brain },
  { name: '포트폴리오', href: '/portfolio', icon: Briefcase },
  { name: '더보기', href: '#', icon: Menu },
]

export default function StockMindLayout({ children }: StockMindLayoutProps) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const { user, logout } = useUserStore()
  const { connectWebSocket, disconnectWebSocket } = useMarketStore()

  useEffect(() => {
    // WebSocket 연결
    connectWebSocket()
    return () => {
      disconnectWebSocket()
    }
  }, [])

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Desktop Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-neutral-900 border-r border-neutral-800 transform transition-transform duration-200 ease-in-out lg:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between px-6 border-b border-neutral-800">
            <Link href="/" className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-white">StockMind</span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-neutral-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Search Bar */}
          <div className="px-4 py-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-400" />
              <input
                type="text"
                placeholder="종목 검색..."
                className="w-full pl-10 pr-4 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-2 py-4 space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-neutral-300 hover:bg-neutral-800 hover:text-white"
                  )}
                >
                  <item.icon className="mr-3 h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* User Section */}
          <div className="border-t border-neutral-800 p-4">
            {user ? (
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{user.username || user.email}</p>
                    <p className="text-xs text-neutral-400 capitalize">{user.subscriptionTier} Plan</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <button
                    onClick={toggleTheme}
                    className="p-2 text-neutral-400 hover:text-white transition-colors"
                  >
                    {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                  </button>
                  <Link
                    href="/settings"
                    className="p-2 text-neutral-400 hover:text-white transition-colors"
                  >
                    <Settings className="h-5 w-5" />
                  </Link>
                  <button
                    onClick={logout}
                    className="p-2 text-neutral-400 hover:text-white transition-colors"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center justify-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                로그인
              </Link>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-neutral-900 border-b border-neutral-800">
        <div className="flex items-center justify-between h-16 px-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-white"
          >
            <Menu className="h-6 w-6" />
          </button>
          <Link href="/" className="flex items-center space-x-2">
            <TrendingUp className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold text-white">StockMind</span>
          </Link>
          <button className="text-white">
            <Search className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className={cn(
        "transition-all duration-200 ease-in-out",
        "lg:ml-64",
        "pt-16 lg:pt-0 pb-20 lg:pb-0"
      )}>
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-neutral-900 border-t border-neutral-800">
        <div className="grid grid-cols-5 h-16">
          {mobileNavigation.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon
            
            if (item.name === '더보기') {
              return (
                <button
                  key={item.name}
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="flex flex-col items-center justify-center text-xs text-neutral-400"
                >
                  <Icon className="h-5 w-5 mb-1" />
                  <span>{item.name}</span>
                </button>
              )
            }
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center text-xs",
                  isActive ? "text-primary" : "text-neutral-400"
                )}
              >
                <Icon className="h-5 w-5 mb-1" />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-neutral-900">
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between h-16 px-4 border-b border-neutral-800">
              <span className="text-lg font-semibold text-white">메뉴</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-neutral-400"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="flex-1 px-4 py-4 space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-white hover:bg-neutral-800 rounded-lg"
                >
                  <item.icon className="mr-3 h-5 w-5" />
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </div>
  )
}