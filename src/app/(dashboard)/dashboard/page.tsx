'use client'

import { useAuthStore } from '@/stores/auth.store'
import { useLogout } from '@/hooks/useAuth'

export default function DashboardPage() {
  const { user } = useAuthStore()
  const { mutate: logout, isPending } = useLogout()

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f4f2', padding: '2rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: 'white',
          borderRadius: '16px',
          padding: '1.5rem 2rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          marginBottom: '2rem'
        }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 600, margin: 0 }}>
              Ласкаво просимо, {user?.name ?? '...'}
            </h1>
            <p style={{ color: '#6b7280', margin: '0.25rem 0 0', fontSize: '0.875rem' }}>
              {user?.email}
            </p>
          </div>
          <button
            onClick={() => logout()}
            disabled={isPending}
            style={{
              backgroundColor: '#0ea5e9',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '0.5rem 1.25rem',
              fontSize: '0.875rem',
              fontWeight: 500,
              cursor: isPending ? 'not-allowed' : 'pointer',
              opacity: isPending ? 0.7 : 1,
            }}
          >
            {isPending ? 'Виходимо...' : 'Вийти'}
          </button>
        </div>

        {/* Placeholder content */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          padding: '2rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          textAlign: 'center',
          color: '#9ca3af'
        }}>
          <p>Галерея фотографій буде тут</p>
        </div>
      </div>
    </div>
  )
}
