import { UserManager } from 'oidc-client-ts'
import type { User } from 'oidc-client-ts'
import { computed, ref } from 'vue'
import { cognitoClientId, cognitoDomain, cognitoLogoutUri, oidcConfig } from './oidcConfig'

const userManager = new UserManager(oidcConfig)

const currentUser = ref<User | null>(null)

userManager.getUser().then((user) => {
  currentUser.value = user
})
userManager.events.addUserLoaded((user) => {
  currentUser.value = user
})
userManager.events.addUserUnloaded(() => {
  currentUser.value = null
})

export const authUser = computed(() => currentUser.value)
export const isAuthenticated = computed(() => !!currentUser.value && !currentUser.value.expired)

export function signIn() {
  return userManager.signinRedirect()
}

export async function handleSignInCallback(): Promise<User> {
  const user = await userManager.signinRedirectCallback()
  currentUser.value = user
  return user
}

export async function getUser(): Promise<User | null> {
  return userManager.getUser()
}

// Cognito's Hosted UI logout endpoint predates RP-Initiated Logout and expects
// its own `logout_uri` query param rather than the standard OIDC
// post_logout_redirect_uri flow, so it's built manually here.
export async function signOut(): Promise<void> {
  await userManager.removeUser()
  const logoutUrl = new URL(`https://${cognitoDomain}/logout`)
  logoutUrl.searchParams.set('client_id', cognitoClientId)
  logoutUrl.searchParams.set('logout_uri', cognitoLogoutUri)
  window.location.assign(logoutUrl.toString())
}
