import { useEffect, useState } from 'react'
import { watchUser } from '../services/auth'

/** user is undefined while we are still finding out, null when signed out. */
export function useUser() {
  const [user, setUser] = useState(undefined)
  useEffect(() => watchUser(setUser, () => setUser(null)), [])
  return user
}
