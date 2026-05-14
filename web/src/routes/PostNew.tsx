import { Link } from 'react-router'

export default function PostNew() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <Link to="/" className="text-sm text-gray-500 hover:underline">
        ← 목록
      </Link>
      <h1 className="mt-2 text-xl font-semibold">새 글</h1>
      <p className="mt-4 text-gray-500">(작성 폼 자리)</p>
    </main>
  )
}
