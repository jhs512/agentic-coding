import { Link, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkBreaks from 'remark-breaks'
import { supabase } from '../lib/supabase'

type Post = {
  id: string
  title: string
  body: string
  author_id: string
  created_at: string
  updated_at: string
}

async function fetchPost(id: string): Promise<Post | null> {
  const { data, error } = await supabase
    .from('posts')
    .select('id, title, body, author_id, created_at, updated_at')
    .eq('id', id)
    .maybeSingle()
  if (error) throw error
  return data
}

export default function PostDetail() {
  const { id } = useParams<{ id: string }>()
  const { data: post, isLoading, error } = useQuery({
    queryKey: ['posts', id],
    queryFn: () => fetchPost(id!),
    enabled: !!id,
  })

  return (
    <main className="mx-auto max-w-2xl p-6">
      <Link to="/" className="text-sm text-gray-500 hover:underline">
        ← 목록
      </Link>

      {isLoading ? (
        <p className="mt-6 text-gray-500">불러오는 중…</p>
      ) : error ? (
        <p className="mt-6 text-red-600">
          글을 불러오지 못했습니다: {(error as Error).message}
        </p>
      ) : !post ? (
        <div className="mt-6 space-y-2">
          <h1 className="text-xl font-semibold">찾을 수 없는 글입니다.</h1>
          <Link to="/" className="text-sm text-blue-600 hover:underline">
            목록으로 돌아가기
          </Link>
        </div>
      ) : (
        <article className="mt-2">
          <h1 className="text-xl font-semibold">{post.title}</h1>
          <p className="mt-1 text-xs text-gray-500">
            {new Date(post.created_at).toLocaleString('ko-KR')}
          </p>
          <div className="prose mt-6 max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>
              {post.body}
            </ReactMarkdown>
          </div>
        </article>
      )}
    </main>
  )
}
