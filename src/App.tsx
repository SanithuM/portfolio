import { lazy, Suspense } from 'react'
import Editorial from './Editorial'

export default function App() {
  const brutal = new URLSearchParams(window.location.search).get('style') === 'brutal'
  return brutal ? (
    <Suspense fallback={<div className="min-h-svh bg-paper" />}>
    </Suspense>
  ) : (
    <Editorial />
  )
}
