import { Link, useParams } from 'react-router'

export default function PostDetail() {
  const { id } = useParams<{ id: string }>()
  return (
    <main className="mx-auto max-w-2xl p-6">
      <Link to="/" className="text-sm text-gray-500 hover:underline">
        ← 목록
      </Link>
      <h1 className="mt-2 text-xl font-semibold">글 #{id}</h1>
      <p className="mt-4 text-gray-500">(아직 비어있음)</p>
    </main>
  )
}
