// 보여 줄 데이터가 없을 때 쓴다.
// children으로 "등록하러 가기" 같은 다음 행동 버튼을 넣을 수 있다.
function EmptyState({ message = '데이터가 없습니다.', children }) {
  return (
    <div className="state">
      <p>{message}</p>
      {children}
    </div>
  )
}

export default EmptyState
