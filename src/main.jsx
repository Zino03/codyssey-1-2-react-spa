import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import ToastProvider from './contexts/ToastProvider.jsx'

// BrowserRouter가 주소창(URL)을 감시하고, 그 아래 컴포넌트들이 현재 경로를 알 수 있게 한다.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      {/* 어느 페이지에서든 알림을 띄울 수 있도록 앱 전체를 감싼다 */}
      <ToastProvider>
        <App />
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>,
)
