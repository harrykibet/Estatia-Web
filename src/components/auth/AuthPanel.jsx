import { useEffect, useMemo, useState } from 'react'
import {
  GoogleAuthProvider,
  OAuthProvider,
  createUserWithEmailAndPassword,
  linkWithPopup,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut
} from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { authErrorMessage } from '@/services/authErrors.mjs'
import './AuthPanel.css'

function appleProvider() {
  const provider = new OAuthProvider('apple.com')
  provider.addScope('email')
  provider.addScope('name')
  return provider
}

export default function AuthPanel() {
  const [user, setUser] = useState(null)
  const [authReady, setAuthReady] = useState(false)
  const [mode, setMode] = useState('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)

  useEffect(() => onAuthStateChanged(auth, (nextUser) => {
    setUser(nextUser)
    setAuthReady(true)
    setBusy(false)
  }), [])

  const appleLinked = useMemo(
    () => Boolean(user?.providerData.some((provider) => provider.providerId === 'apple.com')),
    [user]
  )
  const googleLinked = useMemo(
    () => Boolean(user?.providerData.some((provider) => provider.providerId === 'google.com')),
    [user]
  )

  const runProviderSignIn = async (provider) => {
    setBusy(true)
    setError(null)
    setNotice(null)
    try {
      await signInWithPopup(auth, provider)
    } catch (signInError) {
      setError(authErrorMessage(signInError))
    } finally {
      setBusy(false)
    }
  }

  const handleEmailSubmit = async (event) => {
    event.preventDefault()
    if (busy) return

    setBusy(true)
    setError(null)
    setNotice(null)
    try {
      if (mode === 'signup') {
        await createUserWithEmailAndPassword(auth, email.trim(), password)
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password)
      }
      setPassword('')
    } catch (signInError) {
      setError(authErrorMessage(signInError))
    } finally {
      setBusy(false)
    }
  }

  const handleAppleLink = async () => {
    if (!auth.currentUser || busy || appleLinked) return

    setBusy(true)
    setError(null)
    setNotice(null)
    try {
      // Explicitly links to the current Firebase UID. Never merge by email.
      const result = await linkWithPopup(auth.currentUser, appleProvider())
      setUser(result.user)
      setNotice('Apple sign-in is now linked to this Estatia account.')
    } catch (linkError) {
      setError(authErrorMessage(linkError))
    } finally {
      setBusy(false)
    }
  }

  const handleGoogleLink = async () => {
    if (!auth.currentUser || busy || googleLinked) return

    setBusy(true)
    setError(null)
    setNotice(null)
    try {
      // Link Google to the current Firebase UID so Android Google sign-in
      // resolves to this same Estatia account.
      const result = await linkWithPopup(auth.currentUser, new GoogleAuthProvider())
      setUser(result.user)
      setNotice('Google sign-in is now linked to this Estatia account.')
    } catch (linkError) {
      setError(authErrorMessage(linkError))
    } finally {
      setBusy(false)
    }
  }

  const handleSignOut = async () => {
    setBusy(true)
    setError(null)
    setNotice(null)
    try {
      await signOut(auth)
    } catch (signOutError) {
      setError(authErrorMessage(signOutError))
    } finally {
      setBusy(false)
    }
  }

  if (!authReady) {
    return <section className="auth-panel" aria-label="Account"><p>Checking account…</p></section>
  }

  if (user) {
    return (
      <section className="auth-panel" aria-label="Account">
        <div className="auth-account">
          <div>
            <p className="auth-eyebrow">Signed in</p>
            <strong>{user.displayName || user.email || 'Estatia account'}</strong>
          </div>
          <div className="auth-actions">
            {!appleLinked && (
              <button type="button" className="auth-secondary" onClick={handleAppleLink} disabled={busy}>
                Link Apple
              </button>
            )}
            {!googleLinked && (
              <button type="button" className="auth-secondary" onClick={handleGoogleLink} disabled={busy}>
                Link Google
              </button>
            )}
            <button type="button" onClick={handleSignOut} disabled={busy}>
              {busy ? 'Working…' : 'Sign out'}
            </button>
          </div>
        </div>
        {error && <p className="auth-error" role="alert">{error}</p>}
        {notice && <p className="auth-notice" role="status">{notice}</p>}
      </section>
    )
  }

  return (
    <section className="auth-panel" aria-label="Sign in to Estatia">
      <div className="auth-heading">
        <div>
          <p className="auth-eyebrow">Estatia account</p>
          <h2>{mode === 'signup' ? 'Create an account' : 'Welcome back'}</h2>
        </div>
        <div className="auth-mode-toggle" aria-label="Account action">
          <button
            type="button"
            className={mode === 'signin' ? 'selected' : ''}
            onClick={() => { setMode('signin'); setError(null) }}
            disabled={busy}
          >
            Sign in
          </button>
          <button
            type="button"
            className={mode === 'signup' ? 'selected' : ''}
            onClick={() => { setMode('signup'); setError(null) }}
            disabled={busy}
          >
            Register
          </button>
        </div>
      </div>

      <div className="auth-provider-actions">
        <button type="button" className="auth-provider auth-google" onClick={() => runProviderSignIn(new GoogleAuthProvider())} disabled={busy}>
          Continue with Google
        </button>
        <button type="button" className="auth-provider auth-apple" onClick={() => runProviderSignIn(appleProvider())} disabled={busy}>
          <span aria-hidden="true"></span> Continue with Apple
        </button>
      </div>

      <div className="auth-divider"><span>or use email</span></div>

      <form className="auth-form" onSubmit={handleEmailSubmit}>
        <label>
          Email
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            maxLength={254}
            disabled={busy}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={6}
            required
            disabled={busy}
          />
        </label>
        <button type="submit" disabled={busy}>
          {busy ? 'Working…' : mode === 'signup' ? 'Create account' : 'Sign in with email'}
        </button>
      </form>

      {error && <p className="auth-error" role="alert">{error}</p>}
      <p className="auth-footnote">
        Your Estatia account works across iOS, Android and web. Sign-in credentials are managed by Firebase Authentication / Google Identity Platform.
      </p>
    </section>
  )
}
