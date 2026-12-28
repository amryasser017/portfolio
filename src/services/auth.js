import { getAuthClient } from '../lib/firebase'

/** Calls back with the user (or null) now and on every change. Returns a stop function. */
export function watchUser(onUser, onError) {
  let stopped = false
  let unsubscribe = () => {}
  getAuthClient()
    .then(({ auth, sdk }) => {
      if (!stopped) unsubscribe = sdk.onAuthStateChanged(auth, onUser, onError)
    })
    .catch(onError)
  return () => {
    stopped = true
    unsubscribe()
  }
}

export async function signIn(email, password) {
  const { auth, sdk } = await getAuthClient()
  await sdk.signInWithEmailAndPassword(auth, email, password)
}

export async function signOut() {
  const { auth, sdk } = await getAuthClient()
  await sdk.signOut(auth)
}
