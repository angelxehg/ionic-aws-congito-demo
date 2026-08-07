import { getUser } from '@/auth/authService'

export async function fetchHelloWorld(): Promise<string> {
  const user = await getUser()
  const response = await fetch(import.meta.env.VITE_API_URL, {
    headers: { Authorization: `Bearer ${user?.access_token}` },
  })
  if (!response.ok) {
    throw new Error(`hello-world request failed: ${response.status}`)
  }
  const data = await response.json()
  return data.message
}
