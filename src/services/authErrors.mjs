const messages = {
  'auth/account-exists-with-different-credential':
    'An account already exists for this sign-in address. Sign in with your existing method, then link the new provider from your account.',
  'auth/credential-already-in-use':
    'This Apple or Google credential is already linked to another Estatia account. Sign in to that account before linking it here.',
  'auth/provider-already-linked':
    'This sign-in method is already linked to your Estatia account.',
  'auth/popup-closed-by-user':
    'The sign-in window was closed before authentication finished.',
  'auth/popup-blocked':
    'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.',
  'auth/cancelled-popup-request':
    'Another sign-in request is already open. Complete or close it before trying again.',
  'auth/email-already-in-use':
    'An Estatia account already uses this email address. Sign in instead.',
  'auth/invalid-email':
    'Enter a valid email address.',
  'auth/invalid-credential':
    'The sign-in details are invalid or have expired. Try again.',
  'auth/weak-password':
    'Choose a stronger password.',
  'auth/user-disabled':
    'This account is disabled. Contact Estatia support.',
  'auth/user-not-found':
    'No account was found for those details.',
  'auth/wrong-password':
    'The email or password is incorrect.',
  'auth/operation-not-allowed':
    'This sign-in method is not enabled for this Estatia environment.',
  'auth/network-request-failed':
    'The authentication service could not be reached. Check your connection.',
  'auth/too-many-requests':
    'Too many attempts were made. Wait a while and try again.'
};

export function authErrorMessage(error) {
  const code = typeof error?.code === 'string' ? error.code : '';
  return messages[code] ?? 'Sign-in could not be completed. Please try again.';
}
