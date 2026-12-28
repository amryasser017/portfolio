const wrongLogin = 'The email or password is wrong.'

const messages = {
  'permission-denied': "This account isn't allowed to do that. Check that your UID is in the published Firestore rules.",
  unavailable: "Couldn't reach the database. Check your connection and try again.",
  'auth/invalid-credential': wrongLogin,
  'auth/wrong-password': wrongLogin,
  'auth/user-not-found': wrongLogin,
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/too-many-requests': 'Too many attempts. Wait a few minutes and try again.',
  'auth/network-request-failed': "Couldn't connect. Check your connection and try again.",
}

export const describeError = (error) => messages[error?.code] ?? 'Something went wrong. Try again.'
