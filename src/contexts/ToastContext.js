import { createContext } from 'react'

// 알림을 띄우는 함수(showToast)를 앱 전체에 전달하는 통로.
// 값은 ToastProvider가 채우고, 꺼내 쓸 때는 useToast() 훅을 쓴다.
export const ToastContext = createContext(null)
