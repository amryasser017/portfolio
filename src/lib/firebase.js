// The one place that knows how to start Firebase. Everything is loaded on
// demand so visitors never download the auth SDK.
const env = import.meta.env

const config = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  appId: env.VITE_FIREBASE_APP_ID,
}
const useEmulators = env.VITE_USE_EMULATORS === '1'

export const isFirebaseConfigured = Boolean(config.apiKey && config.projectId)

function once(create) {
  let promise
  return () => {
    promise ??= create().catch((error) => {
      promise = undefined // let a retry start fresh
      throw error
    })
    return promise
  }
}

const getApp = once(async () => {
  const { initializeApp } = await import('firebase/app')
  return initializeApp(config)
})

/** @returns {Promise<{ db, fs }>} the database and the Firestore functions */
export const getDb = once(async () => {
  const [app, fs] = await Promise.all([getApp(), import('firebase/firestore/lite')])
  const db = fs.getFirestore(app)
  if (useEmulators) fs.connectFirestoreEmulator(db, '127.0.0.1', 8080)
  return { db, fs }
})

export const getAuthClient = once(async () => {
  const [app, sdk] = await Promise.all([getApp(), import('firebase/auth')])
  const auth = sdk.getAuth(app)
  if (useEmulators) sdk.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  return { auth, sdk }
})
