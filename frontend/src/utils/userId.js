// 브라우저마다 하나씩 만들어 두는 익명 사용자 ID.
// 게시글 수정·삭제와 D-day 목록의 본인 확인에 쓰이므로 추측하기 어려운 값으로 만든다.
export function getUserId() {
  let userId = localStorage.getItem('userId')
  if (!userId) {
    userId = 'user_' + crypto.randomUUID()
    localStorage.setItem('userId', userId)
  }
  return userId
}
