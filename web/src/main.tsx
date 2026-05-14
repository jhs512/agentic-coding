import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import PostList from './routes/PostList'
import PostDetail from './routes/PostDetail'
import PostNew from './routes/PostNew'
import PostEdit from './routes/PostEdit'
import AuthCallback from './routes/AuthCallback'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PostList />} />
          <Route path="/p/new" element={<PostNew />} />
          <Route path="/p/:id" element={<PostDetail />} />
          <Route path="/p/:id/edit" element={<PostEdit />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
)
