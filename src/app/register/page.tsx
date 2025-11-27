'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  TrendingUp,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Github,
  Chrome,
  AlertCircle,
  Loader2,
  CheckCircle2
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useUserStore } from '@/stores/userStore'

export default function RegisterPage() {
  const router = useRouter()
  const { setUser } = useUserStore()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [agreedToTerms, setAgreedToTerms] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('비밀번호가 일치하지 않습니다.')
      setIsLoading(false)
      return
    }

    if (formData.password.length < 8) {
      setError('비밀번호는 8자 이상이어야 합니다.')
      setIsLoading(false)
      return
    }

    if (!agreedToTerms) {
      setError('서비스 이용약관에 동의해주세요.')
      setIsLoading(false)
      return
    }

    // Mock registration - 실제로는 Supabase auth를 사용
    try {
      await new Promise(resolve => setTimeout(resolve, 1500)) // Simulate API call
      
      // Mock user data
      const mockUser = {
        id: '1',
        email: formData.email,
        username: formData.fullName.toLowerCase().replace(' ', ''),
        fullName: formData.fullName,
        subscriptionTier: 'free' as const,
        aiAnalysisCount: 0,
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
      setError('회원가입에 실패했습니다. 다시 시도해주세요.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSocialRegister = async (provider: 'google' | 'github') => {
    setIsLoading(true)
    // Mock social registration
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      // Redirect to OAuth provider
      console.log(`Register with ${provider}`)
    } catch (err) {
      setError(`${provider} 회원가입에 실패했습니다.`)
    } finally {
      setIsLoading(false)
    }
  }

  const passwordStrength = {
    length: formData.password.length >= 8,
    lowercase: /[a-z]/.test(formData.password),
    uppercase: /[A-Z]/.test(formData.password),
    number: /\d/.test(formData.password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(formData.password)
  }

  const strengthScore = Object.values(passwordStrength).filter(Boolean).length
  const getStrengthColor = () => {
    if (strengthScore <= 2) return 'text-bearish'
    if (strengthScore <= 3) return 'text-warning'
    return 'text-bullish'
  }

  const getStrengthText = () => {
    if (strengthScore <= 2) return '약함'
    if (strengthScore <= 3) return '보통'
    return '강함'
  }

  return (
    <div className="min-h-screen bg-neutral-950 flex">
      {/* Left side - Hero */}
      <div className="hidden lg:block lg:flex-1 relative bg-gradient-to-br from-primary/20 to-primary/5">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900/90 to-neutral-950/90" />
        <div className="relative flex items-center justify-center h-full p-12">
          <div className="max-w-lg text-center">
            <div className="mb-8">
              <div className="w-24 h-24 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="h-12 w-12 text-primary" />
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">
                지금 바로 시작하세요
              </h1>
              <p className="text-xl text-neutral-300">
                무료로 AI 기반 주식 분석을<br />체험해보세요
              </p>
            </div>
            
            <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-700 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-4">무료 플랜 혜택</h3>
              <div className="space-y-3 text-left">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-bullish" />
                  <span className="text-neutral-300">월 5회 AI 분석</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-bullish" />
                  <span className="text-neutral-300">무제한 실시간 차트</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-bullish" />
                  <span className="text-neutral-300">기본 알림 서비스</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-bullish" />
                  <span className="text-neutral-300">포트폴리오 관리</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Registration Form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <Link href="/" className="inline-flex items-center gap-3 mb-6">
              <TrendingUp className="h-10 w-10 text-primary" />
              <span className="text-3xl font-bold text-white">StockMind</span>
            </Link>
            <h2 className="text-3xl font-bold text-white mb-2">
              회원가입
            </h2>
            <p className="text-neutral-400">
              무료 계정을 만들고 AI 분석을 시작하세요
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-bearish/10 border border-bearish/30 rounded-lg p-4 flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-bearish flex-shrink-0" />
              <span className="text-bearish text-sm">{error}</span>
            </div>
          )}

          {/* Social Registration */}
          <div className="space-y-3">
            <button
              onClick={() => handleSocialRegister('google')}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-neutral-700 rounded-lg hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Chrome className="h-5 w-5 text-white" />
              <span className="text-white font-medium">Google로 계속하기</span>
            </button>
            
            <button
              onClick={() => handleSocialRegister('github')}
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

          {/* Email Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-neutral-300 mb-2">
                이름
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="홍길동"
                />
              </div>
            </div>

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
                  placeholder="8자 이상 입력"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              
              {/* Password Strength */}
              {formData.password && (
                <div className="mt-2">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-neutral-400">비밀번호 강도:</span>
                    <span className={cn("text-xs font-medium", getStrengthColor())}>
                      {getStrengthText()}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className={cn(
                          "h-1 rounded-full",
                          i <= strengthScore 
                            ? strengthScore <= 2 ? "bg-bearish" : strengthScore <= 3 ? "bg-warning" : "bg-bullish"
                            : "bg-neutral-700"
                        )}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-neutral-300 mb-2">
                비밀번호 확인
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className={cn(
                    "w-full pl-10 pr-12 py-3 bg-neutral-900 border rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:ring-1",
                    formData.confirmPassword && formData.password !== formData.confirmPassword
                      ? "border-bearish focus:border-bearish focus:ring-bearish"
                      : "border-neutral-700 focus:border-primary focus:ring-primary"
                  )}
                  placeholder="비밀번호 다시 입력"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-white"
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                <p className="mt-2 text-sm text-bearish">비밀번호가 일치하지 않습니다.</p>
              )}
            </div>

            <div className="flex items-center">
              <input
                id="agree-terms"
                name="agree-terms"
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="h-4 w-4 text-primary focus:ring-primary border-neutral-700 bg-neutral-900 rounded"
              />
              <label htmlFor="agree-terms" className="ml-2 block text-sm text-neutral-300">
                <Link href="/terms" className="text-primary hover:text-primary/80">
                  서비스 이용약관
                </Link>
                과{' '}
                <Link href="/privacy" className="text-primary hover:text-primary/80">
                  개인정보처리방침
                </Link>
                에 동의합니다.
              </label>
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
                  계정 생성 중...
                </>
              ) : (
                '무료로 시작하기'
              )}
            </button>
          </form>

          {/* Sign in link */}
          <div className="text-center">
            <p className="text-neutral-400">
              이미 계정이 있으신가요?{' '}
              <Link
                href="/login"
                className="text-primary hover:text-primary/80 transition-colors font-medium"
              >
                로그인
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}