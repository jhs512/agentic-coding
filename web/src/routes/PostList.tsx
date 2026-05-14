import { Link } from 'react-router'
import { signInWithKakao, signOut, useSession } from '../lib/useSession'

export default function PostList() {
  const { session, loading } = useSession()
  const user = session?.user
  const displayName =
    (user?.user_metadata?.name as string | undefined) ??
    (user?.user_metadata?.preferred_username as string | undefined) ??
    user?.email ??
    '사용자'

  return (
    <main className="mx-auto max-w-2xl p-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">게시판</h1>
        <div className="flex items-center gap-2">
          {loading ? null : user ? (
            <>
              <span className="text-sm text-gray-600">{displayName}</span>
              <button
                type="button"
                onClick={signOut}
                className="rounded border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
              >
                로그아웃
              </button>
              <Link
                to="/p/new"
                className="rounded bg-black px-3 py-1.5 text-sm text-white"
              >
                글쓰기
              </Link>
            </>
          ) : (
            <button
              type="button"
              onClick={signInWithKakao}
              className="rounded bg-[#FEE500] px-3 py-1.5 text-sm font-medium text-[#191600] hover:brightness-95"
            >
              카카오로 로그인
            </button>
          )}
        </div>
      </header>
      <p className="text-gray-500">아직 글이 없습니다.</p>
    </main>
  )
}
