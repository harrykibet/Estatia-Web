import assert from 'node:assert/strict'
import testCase from 'node:test'
import { authErrorMessage } from '../services/authErrors.mjs'

testCase('auth errors do not expose raw provider error messages', () => {
  const message = authErrorMessage({
    code: 'auth/invalid-credential',
    message: 'sensitive provider diagnostic'
  })
  assert.match(message, /invalid or have expired/i)
  assert.doesNotMatch(message, /sensitive provider diagnostic/)
})

testCase('account collisions are resolved by authenticating the existing account, not email merging', () => {
  assert.match(
    authErrorMessage({ code: 'auth/account-exists-with-different-credential' }),
    /sign in with your existing method.*link/i
  )
  assert.match(
    authErrorMessage({ code: 'auth/credential-already-in-use' }),
    /already linked to another Estatia account/i
  )
})

testCase('unknown authentication failures use a generic message', () => {
  assert.equal(
    authErrorMessage({ code: 'auth/unexpected', message: 'provider internals' }),
    'Sign-in could not be completed. Please try again.'
  )
})
