import Button from './Button.jsx'

// 요청이 실패했을 때 보여 준다.
// onRetry를 넘기면 "다시 시도" 버튼이 생기고, 안 넘기면 메시지만 보인다.
function ErrorState({ message = '문제가 발생했습니다.', onRetry }) {
  return (
    <div className="state state-error" role="alert">
      <p>{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          다시 시도
        </Button>
      )}
    </div>
  )
}

export default ErrorState
