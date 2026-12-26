import { useEffect, useRef } from 'react'
import Button from './Button.jsx'

// 되돌릴 수 없는 동작 전에 한 번 더 묻는 확인 창.
// 브라우저 기본 confirm() 대신 <dialog>를 써서 문구·버튼·디자인을 직접 정한다.
// - open: 열림 여부 (상태는 부모가 가진다)
// - busy: 처리 중이면 버튼을 막고 Esc로 닫히지 않게 한다
// - error: 처리 실패 메시지
function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = '확인',
  busy = false,
  error,
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null)

  // open prop이 바뀔 때 실제 <dialog>를 열고 닫는다
  useEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  // Esc를 누르면 브라우저가 dialog를 직접 닫으려 한다.
  // 그대로 두면 open 상태와 화면이 어긋나므로, 막고 부모에게 닫아 달라고 알린다.
  function handleCancel(event) {
    event.preventDefault()
    if (!busy) onCancel()
  }

  return (
    <dialog
      ref={dialogRef}
      className="dialog"
      onCancel={handleCancel}
      aria-labelledby="confirm-dialog-title"
    >
      <h2 id="confirm-dialog-title">{title}</h2>
      <p>{message}</p>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <div className="actions dialog-actions">
        <Button variant="secondary" onClick={onCancel} disabled={busy}>
          취소
        </Button>
        <Button variant="danger" onClick={onConfirm} disabled={busy}>
          {busy ? '처리 중...' : confirmLabel}
        </Button>
      </div>
    </dialog>
  )
}

export default ConfirmDialog
