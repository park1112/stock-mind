'use client'

import { useState } from 'react'
import { 
  Search, Filter, UserPlus, Edit, Trash2, Shield,
  Check, X, Mail, Phone, Calendar, Globe, Key,
  MoreVertical, Lock, Unlock, UserCheck, AlertTriangle
} from 'lucide-react'

export default function UsersManagementPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">
            사용자 관리
          </h1>
          <p className="text-neutral-400 mt-1">
            시스템 사용자 및 권한 관리
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-white mb-4">사용자 관리</h2>
        <p className="text-neutral-400 mb-6">
          이 페이지는 사용자 관리를 위한 공간입니다.
          실제 구현에서는 사용자 권한 관리, 계정 관리, 역할 설정 등을 여기에 추가하실 수 있습니다.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-400">전체 사용자</p>
                <p className="text-2xl font-bold text-white">5</p>
              </div>
              <UserCheck className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          
          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-400">활성 사용자</p>
                <p className="text-2xl font-bold text-white">3</p>
              </div>
              <Check className="w-8 h-8 text-green-400" />
            </div>
          </div>

          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-400">관리자</p>
                <p className="text-2xl font-bold text-white">1</p>
              </div>
              <Shield className="w-8 h-8 text-red-400" />
            </div>
          </div>

          <div className="bg-neutral-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-400">정지된 계정</p>
                <p className="text-2xl font-bold text-white">1</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}