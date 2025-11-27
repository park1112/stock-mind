'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  TrendingUp,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Github,
  Chrome,
  AlertCircle,
  Loader2
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useUserStore } from '@/stores/userStore'

export default function LoginPage() {
  const router = useRouter()
  const { setUser } = useUserStore()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    // Mock login - 실제로는 Supabase auth를 사용
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
      
      // Mock user data
      const mockUser = {
        id: '1',
        email: formData.email,
        username: 'testuser',
        fullName: 'Test User',
        subscriptionTier: 'free' as const,
        aiAnalysisCount: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
        settings: {
          theme: 'dark' as const,
          notifications: true,
          language: 'ko' as const,
          defaultView: 'grid' as const
        }
      }
      
      setUser(mockUser)
      router.push('/')
    } catch (err) {
      setError('로그인에 실패했습니다. 이메일과 비밀번호를 확인해주세요.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSocialLogin = async (provider: 'google' | 'github') => {
    setIsLoading(true)
    // Mock social login
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      // Redirect to OAuth provider
      console.log(`Login with ${provider}`)
    } catch (err) {
      setError(`${provider} 로그인에 실패했습니다.`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-neutral-950 flex">
      {/* Left side - Login Form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <Link href="/" className="inline-flex items-center gap-3 mb-6">
              <TrendingUp className="h-10 w-10 text-primary" />
              <span className="text-3xl font-bold text-white">StockMind</span>
            </Link>
            <h2 className="text-3xl font-bold text-white mb-2">
              로그인
            </h2>
            <p className="text-neutral-400">
              AI 기반 주식 분석을 시작하세요
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-bearish/10 border border-bearish/30 rounded-lg p-4 flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-bearish flex-shrink-0" />
              <span className="text-bearish text-sm">{error}</span>
            </div>
          )}

          {/* Social Login */}
          <div className="space-y-3">
            <button
              onClick={() => handleSocialLogin('google')}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-neutral-700 rounded-lg hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Chrome className="h-5 w-5 text-white" />
              <span className="text-white font-medium">Google로 계속하기</span>
            </button>
            
            <button
              onClick={() => handleSocialLogin('github')}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-neutral-700 rounded-lg hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Github className="h-5 w-5 text-white" />
              <span className="text-white font-medium">GitHub로 계속하기</span>
            </button>
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-neutral-700" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-neutral-950 text-neutral-400">또는</span>
            </div>
          </div>

          {/* Email Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-300 mb-2">
                이메일 주소
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-neutral-300 mb-2">
                비밀번호
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-10 pr-12 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-primary focus:ring-primary border-neutral-700 bg-neutral-900 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-neutral-300">
                  로그인 상태 유지
                </label>
              </div>

              <Link
                href="/forgot-password"
                className="text-sm text-primary hover:text-primary/80 transition-colors"
              >
                비밀번호 찾기
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={cn(
                "w-full py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2",
                "bg-primary hover:bg-primary/90 text-white",
                "disabled:opacity-50 disabled:cursor-not-allowed"
              )}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  로그인 중...
                </>
              ) : (
                '로그인'
              )}
            </button>
          </form>

          {/* Sign up link */}
          <div className="text-center">
            <p className="text-neutral-400">
              아직 계정이 없으신가요?{' '}
              <Link
                href="/register"
                className="text-primary hover:text-primary/80 transition-colors font-medium"
              >
                회원가입
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Hero */}
      <div className="hidden lg:block lg:flex-1 relative bg-gradient-to-br from-primary/20 to-primary/5">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900/90 to-neutral-950/90" />
        <div className="relative flex items-center justify-center h-full p-12">
          <div className="max-w-lg text-center">
            <div className="mb-8">
              <div className="w-24 h-24 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="h-12 w-12 text-primary" />
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">
                AI가 분석하는<br />스마트 투자
              </h1>
              <p className="text-xl text-neutral-300">
                실시간 데이터와 AI 분석으로<br />더 나은 투자 결정을 내리세요
              </p>
            </div>
            
            <div className="space-y-4 text-left">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-primary" />
                </div>
                <span className="text-neutral-300">실시간 주가 모니터링</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-primary" />
                </div>
                <span className="text-neutral-300">AI 기반 투자 추천</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-primary" />
                </div>
                <span className="text-neutral-300">포트폴리오 관리</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-primary" />
                </div>
                <span className="text-neutral-300">스마트 알림 시스템</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}