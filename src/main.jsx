import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import { checkConnection } from './lib/checkConnection.js'

// TODO(Step 4): 연결 확인이 끝나면 아래 두 줄과 checkConnection.js를 삭제한다
if (import.meta.env.DEV) checkConnection()

// BrowserRouter가 주소창(URL)을 감시하고, 그 아래 컴포넌트들이 현재 경로를 알 수 있게 한다.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
