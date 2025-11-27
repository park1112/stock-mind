'use client'

import { useState } from 'react'
import { 
  Package, TruckIcon, AlertTriangle, Users, Plus, Search, 
  ChevronRight, Download, Upload, Settings, Bell, Calendar,
  Home, BarChart3, ShoppingCart, Filter, X, Check
} from 'lucide-react'

export default function ComponentLibraryPage() {
  return (
    <div className="min-h-screen bg-neutral-950 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">컴포넌트 라이브러리</h1>
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
          <p className="text-neutral-400">
            이 페이지는 UI 컴포넌트 라이브러리를 위한 공간입니다.
            실제 구현에서는 필요한 컴포넌트들을 여기에 추가하실 수 있습니다.
          </p>
        </div>
      </div>
    </div>
  )
}