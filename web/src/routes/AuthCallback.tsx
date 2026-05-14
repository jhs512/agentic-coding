import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { supabase } from '../lib/supabase'

export default function AuthCallback() {
  const navigate = useNavigate()

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session) {
        navigate('/', { replace: true })
        return
      }
      if (event === 'INITIAL_SESSION' && !session) {
        navigate('/', { replace: true })
      }
    })
    return () => sub.subscription.unsubscribe()
  }, [navigate])

  return (
    <main className="mx-auto max-w-2xl p-6">
      <p className="text-gray-500">로그인 처리 중…</p>
    </main>
  )
}
