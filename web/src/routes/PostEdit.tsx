import { Link, useParams } from 'react-router'

export default function PostEdit() {
  const { id } = useParams<{ id: string }>()
  return (
    <main className="mx-auto max-w-2xl p-6">
      <Link to={`/p/${id}`} className="text-sm text-gray-500 hover:underline">
        ← 글로 돌아가기
      </Link>
      <h1 className="mt-2 text-xl font-semibold">글 수정 #{id}</h1>
      <p className="mt-4 text-gray-500">(수정 폼 자리)</p>
    </main>
  )
}
