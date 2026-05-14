import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { signInWithKakao, signOut, useSession } from '../lib/useSession'
import { supabase } from '../lib/supabase'

type Post = {
  id: string
  title: string
  author_id: string
  created_at: string
}

async function fetchPosts(): Promise<Post[]> {
  const { data, error } = await supabase
    .from('posts')
    .select('id, title, author_id, created_at')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export default function PostList() {
  const { session, loading: sessionLoading } = useSession()
  const user = session?.user
  const displayName =
    (user?.user_metadata?.name as string | undefined) ??
    (user?.user_metadata?.preferred_username as string | undefined) ??
    user?.email ??
    '사용자'

  const { data: posts, isLoading, error } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  })

  return (
    <main className="mx-auto max-w-2xl p-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">게시판</h1>
        <div className="flex items-center gap-2">
          {sessionLoading ? null : user ? (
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

      {isLoading ? (
        <p className="text-gray-500">불러오는 중…</p>
      ) : error ? (
        <p className="text-red-600">
          글을 불러오지 못했습니다: {(error as Error).message}
        </p>
      ) : !posts || posts.length === 0 ? (
        <p className="text-gray-500">아직 글이 없습니다.</p>
      ) : (
        <ul className="divide-y">
          {posts.map((post) => (
            <li key={post.id} className="py-3">
              <Link to={`/p/${post.id}`} className="block hover:bg-gray-50">
                <h2 className="text-base font-medium">{post.title}</h2>
                <p className="mt-1 text-xs text-gray-500">
                  {new Date(post.created_at).toLocaleString('ko-KR')}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
