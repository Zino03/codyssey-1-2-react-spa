// 데이터를 기다리는 동안 보여 준다. message로 상황에 맞는 문구를 바꿀 수 있다.
function Loading({ message = '불러오는 중...' }) {
  return (
    <div className="state" role="status">
      <span className="spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  )
}

export default Loading
