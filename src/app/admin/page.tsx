'use client'

import { useState, useEffect } from 'react'
import { 
  Users, Package, ShoppingCart, TrendingUp, AlertTriangle,
  Activity, Database, Shield, Clock, Server, Globe,
  BarChart3, PieChart, TrendingDown, CheckCircle
} from 'lucide-react'

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">
            관리자 대시보드
          </h1>
          <p className="text-neutral-400 mt-1">
            시스템 전체 현황 및 모니터링
          </p>
        </div>
        <div className="text-sm text-neutral-500">
          마지막 업데이트: {new Date().toLocaleString('ko-KR')}
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-white mb-4">시스템 현황</h2>
        <p className="text-neutral-400">
          이 페이지는 관리자 대시보드를 위한 공간입니다.
          실제 구현에서는 시스템 모니터링 및 관리 기능을 여기에 추가하실 수 있습니다.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Users className="w-6 h-6 text-blue-400" />
              <div>
                <p className="text-sm text-neutral-400">활성 사용자</p>
                <p className="text-xl font-semibold text-white">28</p>
              </div>
            </div>
          </div>
          
          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Package className="w-6 h-6 text-green-400" />
              <div>
                <p className="text-sm text-neutral-400">등록 제품</p>
                <p className="text-xl font-semibold text-white">156</p>
              </div>
            </div>
          </div>
          
          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <ShoppingCart className="w-6 h-6 text-purple-400" />
              <div>
                <p className="text-sm text-neutral-400">총 주문수</p>
                <p className="text-xl font-semibold text-white">1,234</p>
              </div>
            </div>
          </div>
          
          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Globe className="w-6 h-6 text-orange-400" />
              <div>
                <p className="text-sm text-neutral-400">API 호출</p>
                <p className="text-xl font-semibold text-white">15,234</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}