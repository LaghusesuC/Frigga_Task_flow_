import { useState } from 'react'
import { AlertCircle, ArrowRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import AuthFrame from '../components/AuthFrame.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { getApiError } from '../utils/apiError.js'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Your passwords do not match.')
      return
    }

    setSubmitting(true)

    try {
      await register({ name: name.trim(), email: email.trim(), password })
      navigate('/', { replace: true })
    } catch (requestError) {
      setError(getApiError(requestError))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthFrame
      eyebrow="Get started"
      title="Create your account"
      description="Set up your space and make your priorities easier to see."
      footer={
        <>
          Already have an account?{' '}
          <Link className="font-semibold text-emerald-800 hover:underline" to="/login">
            Sign in
          </Link>
        </>
      }
    >
      <form className="grid gap-4" onSubmit={handleSubmit}>
        {error && (
          <div className="alert" role="alert">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        <div>
          <label className="field-label" htmlFor="register-name">
            Your name
          </label>
          <input
            className="input-control"
            id="register-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Alex Morgan"
            maxLength={100}
            required
          />
        </div>
        <div>
          <label className="field-label" htmlFor="register-email">
            Email address
          </label>
          <input
            className="input-control"
            id="register-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            maxLength={254}
            required
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="register-password">
              Password
            </label>
            <input
              className="input-control"
              id="register-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={8}
              maxLength={72}
              placeholder="At least 8 characters"
              required
            />
          </div>
          <div>
            <label className="field-label" htmlFor="confirm-password">
              Confirm password
            </label>
            <input
              className="input-control"
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              minLength={8}
              maxLength={72}
              placeholder="Repeat password"
              required
            />
          </div>
        </div>
        <button
          className="button button-primary mt-2 w-full"
          type="submit"
          disabled={submitting}
        >
          {submitting ? 'Creating account…' : 'Create account'}
          {!submitting && <ArrowRight size={15} />}
        </button>
      </form>
    </AuthFrame>
  )
}
