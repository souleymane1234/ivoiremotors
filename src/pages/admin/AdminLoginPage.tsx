import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Seo } from '../../components/seo/Seo'
import { Button } from '../../components/ui/Button'
import { Input, Label } from '../../components/ui/Field'
import { Logo } from '../../components/layout/Logo'
import { useApp } from '../../hooks/useApp'
import { DEMO_ADMIN_EMAIL, DEMO_ADMIN_PASSWORD } from '../../data/company'

export function AdminLoginPage() {
  const { session, login } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  if (session) return <Navigate to="/admin" replace />

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login(email, password)
      navigate('/admin')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Connexion impossible.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-ink px-4">
      <Seo title="Connexion admin | Ivoire Motors" description="Espace d’administration Ivoire Motors." path="/admin/login" noIndex />
      <div className="w-full max-w-md bg-ivory p-5 sm:p-8">
        <Logo />
        <h1 className="mt-6 font-display text-3xl sm:mt-8 sm:text-4xl">Espace administration</h1>
        <p className="mt-2 text-sm text-muted">Véhicules, réservations, demandes et témoignages.</p>
        <form onSubmit={onSubmit} className="mt-6 grid gap-4">
          <div>
            <Label htmlFor="email">E-mail</Label>
            <Input id="email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
          </div>
          <div>
            <Label htmlFor="password">Mot de passe</Label>
            <Input id="password" type="password" required value={password} onChange={(event) => setPassword(event.target.value)} />
          </div>
          {error ? <p className="text-sm text-red-700">{error}</p> : null}
          <Button type="submit" className="w-full" disabled={loading}>{loading ? 'Connexion…' : 'Se connecter'}</Button>
        </form>
        <p className="mt-5 text-xs leading-5 text-muted">
          Compte de démonstration : {DEMO_ADMIN_EMAIL} / {DEMO_ADMIN_PASSWORD}
        </p>
      </div>
    </div>
  )
}
