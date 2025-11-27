'use client'

import { useState } from 'react'
import { 
  Database, Download, Upload, RefreshCw, HardDrive,
  Clock, AlertTriangle, Check, Trash2, Archive
} from 'lucide-react'

export default function DatabaseManagementPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">
          데이터베이스 관리
        </h1>
        <p className="text-neutral-400 mt-1">
          데이터베이스 백업, 복원 및 유지보수
        </p>
      </div>

      {/* Main Content */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-white mb-4">데이터베이스 현황</h2>
        <p className="text-neutral-400 mb-6">
          이 페이지는 데이터베이스 관리를 위한 공간입니다.
          실제 구현에서는 백업, 복원, 최적화 기능을 여기에 추가하실 수 있습니다.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-400">데이터베이스 크기</p>
                <p className="text-2xl font-bold text-white">2.4 GB</p>
              </div>
              <HardDrive className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          
          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-400">총 레코드</p>
                <p className="text-2xl font-bold text-white">45,234</p>
              </div>
              <Database className="w-8 h-8 text-green-400" />
            </div>
          </div>

          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-400">마지막 백업</p>
                <p className="text-lg font-bold text-white">3시간 전</p>
              </div>
              <Clock className="w-8 h-8 text-orange-400" />
            </div>
          </div>

          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-400">상태</p>
                <p className="text-lg font-bold text-green-400">정상</p>
              </div>
              <Check className="w-8 h-8 text-green-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}