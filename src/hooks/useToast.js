import { useContext } from 'react'
import { ToastContext } from '../contexts/ToastContext.js'

// 어느 컴포넌트에서든 const showToast = useToast() 로 알림을 띄운다
export function useToast() {
  const showToast = useContext(ToastContext)
  if (!showToast) {
    throw new Error('useToast는 ToastProvider 안에서만 쓸 수 있습니다.')
  }
  return showToast
}
