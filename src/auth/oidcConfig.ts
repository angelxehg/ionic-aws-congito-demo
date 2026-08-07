import { UserManagerSettings, WebStorageStateStore } from 'oidc-client-ts'

// Computed from the current origin rather than a baked-in env var, so the same
// build works on the prod domain, localhost, and any Netlify deploy preview
// whose URL is registered as a Cognito app client callback URL.
export const cognitoLogoutUri = `${window.location.origin}/`

export const oidcConfig: UserManagerSettings = {
  authority: `https://cognito-idp.${import.meta.env.VITE_COGNITO_REGION}.amazonaws.com/${import.meta.env.VITE_COGNITO_USER_POOL_ID}`,
  client_id: import.meta.env.VITE_COGNITO_CLIENT_ID,
  redirect_uri: `${window.location.origin}/auth/callback`,
  post_logout_redirect_uri: cognitoLogoutUri,
  response_type: 'code',
  scope: import.meta.env.VITE_COGNITO_SCOPE,
  userStore: new WebStorageStateStore({ store: window.localStorage }),
}

export const cognitoDomain = import.meta.env.VITE_COGNITO_DOMAIN
export const cognitoClientId = import.meta.env.VITE_COGNITO_CLIENT_ID
