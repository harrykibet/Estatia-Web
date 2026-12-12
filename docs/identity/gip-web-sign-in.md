# Web authentication with Google Identity Platform

Estatia Web uses the Firebase Authentication SDK configured for the same Google Identity Platform / Firebase project as the Android and iOS apps.

## Sign-in methods

The web sign-in panel supports:

- Google sign-in using GoogleAuthProvider.
- Apple sign-in using OAuthProvider("apple.com").
- Email/password sign-in and account creation.
- Explicit Apple and Google credential linking for an already authenticated Firebase user.

The web client does not issue Estatia tokens and does not send raw Apple authorization codes or Apple identity tokens to the Estatia API. The Firebase Authentication SDK exchanges external provider credentials and establishes the Firebase session.

## API credential

When web data access is moved behind the Estatia HTTP API, requests must send the Firebase Authentication ID token:

    Authorization: Bearer <Firebase Authentication ID token>

Obtain the token using the Firebase SDK's current-user token method when each request is made; do not save ID tokens in localStorage, sessionStorage, URLs, logs, or application state longer than required. The SDK handles token refresh. Do not send the Google OAuth access token or Apple's raw identity token to the backend.

The current web property discovery code still reads public Firestore listings directly. This sign-in slice does not migrate application data access to the Estatia API.

## Account linking

Apple or Google credentials can be linked only while the user is already signed in. The web flow uses Firebase linkWithPopup on the current user, preserving that Firebase UID. This lets an Apple-first user link Google and use the same Firebase account with the existing Android Google sign-in flow. Do not merge accounts because the Apple, Google, or email strings happen to match.

If Firebase reports account-exists-with-different-credential or credential-already-in-use, the user must authenticate to the existing account and explicitly link the provider. The UI displays an actionable, generic message and does not attempt an automatic merge.

Apple may return a private relay address and may provide the name only on the first successful authorization. Email/name are profile attributes, not account identifiers.

## Firebase console configuration

For the web app's registered authorized domain and the shared project:

1. Enable Google and Apple providers in Firebase Authentication / Identity Platform.
2. Configure Apple's Team ID, Service ID, Key ID and private key in the provider settings. Do not put the private key in the web bundle or repository.
3. Ensure the deployed web hostname and local development domains are included in the provider's approved/authorized domain configuration.
4. Test Apple and Google sign-in on the deployed HTTPS origin, including Safari and private-relay email.
5. Confirm all clients and backend use the intended project. The current web configuration points to project firestore-72e4c.

## Operational notes

- Firebase web API keys and app IDs are public application configuration, not service-account secrets. Do not place service-account keys, Apple .p8 keys or backend secrets in Vite environment variables exposed to the browser.
- Popup flows require the browser to allow the popup initiated by a user gesture. A popup-blocked response asks the user to permit popups and retry.
- Firebase Auth persistence is controlled by the Firebase SDK; this implementation does not manually persist credentials or bearer tokens.
- The sign-in panel is optional for anonymous property browsing; it does not gate public listing discovery.
