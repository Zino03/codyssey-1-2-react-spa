import { useCallback, useEffect, useRef, useState } from 'react'
import { ToastContext } from './ToastContext.js'

const TOAST_DURATION = 3000

// 알림 목록을 가지고 있다가 화면 오른쪽 아래에 보여 준다.
// 페이지 바깥(앱 최상단)에 있어서, 저장 후 다른 페이지로 이동해도 알림이 사라지지 않는다.
function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const nextId = useRef(1)
  const timers = useRef([])

  // type: 'success' | 'error'
  const showToast = useCallback((message, type = 'success') => {
    const id = nextId.current++
    setToasts((prev) => [...prev, { id, message, type }])
    // 일정 시간이 지나면 그 알림만 목록에서 뺀다
    const timer = setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id))
    }, TOAST_DURATION)
    timers.current.push(timer)
  }, [])

  // 앱이 사라질 때 남은 타이머를 정리한다
  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach(clearTimeout)
  }, [])

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {/* aria-live: 화면 낭독기가 새 알림을 자동으로 읽어 준다 */}
      <div className="toast-container" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast toast-${toast.type}`} role="status">
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export default ToastProvider
